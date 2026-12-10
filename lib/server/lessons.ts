import 'server-only'
import {
  createDirectUpload,
  deleteAsset,
  type PlaybackTokens,
  signPlaybackTokens,
} from './mux'
import { type CurrentUser, getCurrentUser, requireUser } from './current-user'
import { db } from '@/db'
import { courses } from '@/db/schema/courses'
import { lessons } from '@/db/schema/lessons'
import { videos } from '@/db/schema/videos'
import { and, asc, eq, gt, sql } from 'drizzle-orm'
import { canViewLesson } from './policies'
import { lessonProgress } from '@/db/schema/lesson-progress'
import { loadEditableCourse, refreshPublicCourse } from './courses'
import { isUniqueViolation, parseOrThrow } from './validation'
import { lessonDetailsSchema, type LessonStatus } from '../schemas/course'
import { NotFoundError, ValidationError } from './errors'
import { z } from 'zod'
import { findOwnedAssetId } from './videos'

export const COMPLETE_AT = 0.9 // 90% of time watched

export type LessonPlayback =
  | {
      canView: true
      playbackId: string
      tokens: PlaybackTokens
      startSeconds: number
      // visitors watching a preview can't save progress
      savesProgress: boolean
    }
  | { canView: false }

export const loadLessonAccess = async (
  lessonId: string,
  currentUser: CurrentUser | null,
) => {
  const [row] = await db
    .select({
      courseId: courses.id,
      ownerId: courses.ownerId,
      access: courses.access,
      isFreePreview: lessons.isFreePreview,
      playbackId: videos.muxPlaybackId,
      durationSeconds: videos.durationSeconds,
    })
    .from(lessons)
    .innerJoin(courses, eq(courses.id, lessons.courseId))
    .innerJoin(
      videos,
      and(eq(videos.lessonId, lessons.id), eq(videos.status, 'ready')),
    )
    .where(and(eq(lessons.id, lessonId), eq(lessons.status, 'published')))

  if (!row?.playbackId || row.durationSeconds === null) return null

  const canView = canViewLesson({
    user: currentUser,
    course: {
      ownerId: row.ownerId,
      access: row.access,
    },
    lesson: {
      isFreePreview: row.isFreePreview,
    },
    hasPremiumAccess: false,
  })

  return {
    courseId: row.courseId,
    playbackId: row.playbackId,
    durationSeconds: row.durationSeconds,
    canView,
  }
}

export const getLessonPlayback = async (
  lessonId: string,
): Promise<LessonPlayback | null> => {
  const currentUser = await getCurrentUser()
  const lesson = await loadLessonAccess(lessonId, currentUser)

  if (!lesson) return null
  if (!lesson.canView) return { canView: false }

  const [progress] = currentUser
    ? await db
        .select({ lastPositionSeconds: lessonProgress.lastPositionSeconds })
        .from(lessonProgress)
        .where(
          and(
            eq(lessonProgress.lessonId, lessonId),
            eq(lessonProgress.userId, currentUser.id),
          ),
        )
    : []
  const saved = progress?.lastPositionSeconds ?? 0

  return {
    canView: true,
    playbackId: lesson.playbackId,
    tokens: await signPlaybackTokens(lesson.playbackId),
    // watch from the last saved position if it's less than 90% of the lesson
    startSeconds: saved < lesson.durationSeconds * COMPLETE_AT ? saved : 0,
    savesProgress: currentUser !== null,
  }
}

// the course page's preview. Checked as a visitor, so it can only ever be a free lesson,
// even for a subscriber or the course owner. No progress, always from the start
export const getPreviewPlayback = async (lessonId: string) => {
  const lesson = await loadLessonAccess(lessonId, null)
  if (!lesson?.canView) return null

  return {
    playbackId: lesson.playbackId,
    tokens: await signPlaybackTokens(lesson.playbackId),
  }
}

const selectStudioLessons = () =>
  db
    .select({
      id: lessons.id,
      courseId: lessons.courseId,
      slug: lessons.slug,
      title: lessons.title,
      description: lessons.description,
      position: lessons.position,
      isFreePreview: lessons.isFreePreview,
      status: lessons.status,
      videoStatus: videos.status,
      durationSeconds: videos.durationSeconds,
      progressCount: db.$count(
        lessonProgress,
        eq(lessonProgress.lessonId, lessons.id),
      ),
    })
    .from(lessons)
    .leftJoin(videos, eq(videos.lessonId, lessons.id))

export type StudioLesson = Awaited<ReturnType<typeof listCourseLessons>>[number]

// course was already loaded through loadEditableCourse, which checked permission
export const listCourseLessons = (courseId: string) =>
  selectStudioLessons()
    .where(eq(lessons.courseId, courseId))
    .orderBy(asc(lessons.position))

// a lesson you may edit: its course's owner or an admin (audit #3)
const loadEditableLesson = async (
  currentUser: CurrentUser,
  lessonId: string,
) => {
  if (!z.uuid().safeParse(lessonId).success)
    throw new NotFoundError('Lesson not found')

  const [lesson] = await selectStudioLessons().where(eq(lessons.id, lessonId))
  if (!lesson) throw new NotFoundError('Lesson not found')
  const course = await loadEditableCourse(currentUser, lesson.courseId)

  return { lesson, course }
}

export const getStudioLesson = async (lessonId: string) => {
  const { lesson } = await loadEditableLesson(await requireUser(), lessonId)
  return lesson
}

// new lessons are drafts, added at the end
export const createLesson = async (courseId: string, input: unknown) => {
  const currentUser = await requireUser()
  await loadEditableCourse(currentUser, courseId)
  const details = parseOrThrow(lessonDetailsSchema, input)

  try {
    const [created] = await db
      .insert(lessons)
      .values({
        ...details,
        courseId,
        status: 'draft',
        position: await db.$count(lessons, eq(lessons.courseId, courseId)),
      })
      .returning({ id: lessons.id })
    if (!created) throw new Error('insert returned no lesson')

    return getStudioLesson(created.id)
  } catch (error) {
    if (isUniqueViolation(error)) throw new ValidationError({ slug: 'taken' })
    throw error
  }
}

export const updateLesson = async (lessonId: string, input: unknown) => {
  const currentUser = await requireUser()
  const { lesson, course } = await loadEditableLesson(currentUser, lessonId)
  const details = parseOrThrow(lessonDetailsSchema, input)

  // published lesson links keep working: the slug only changes while it's a draft
  if (details.slug !== lesson.slug && lesson.status !== 'draft') {
    throw new ValidationError({ slug: 'locked' })
  }

  try {
    await db.update(lessons).set(details).where(eq(lessons.id, lessonId))
  } catch (error) {
    if (isUniqueViolation(error)) throw new ValidationError({ slug: 'taken' })
    throw error
  }

  if (course.status === 'published' && lesson.status === 'published') {
    refreshPublicCourse(course.id)
  }
  return getStudioLesson(lessonId)
}

export const setLessonStatus = async (
  lessonId: string,
  status: LessonStatus,
) => {
  const currentUser = await requireUser()
  const { lesson, course } = await loadEditableLesson(currentUser, lessonId)

  if (status === 'published' && lesson.videoStatus !== 'ready') {
    throw new ValidationError({ video: 'not_ready' })
  }
  // learners keep an archived lesson. Back to draft is only for lessons nobody has watched
  if (status === 'draft' && lesson.progressCount > 0) {
    throw new ValidationError({ status: 'has_learners' })
  }

  await db.update(lessons).set({ status }).where(eq(lessons.id, lessonId))

  if (
    course.status === 'published' &&
    (status === 'published' || lesson.status === 'published')
  ) {
    refreshPublicCourse(course.id)
  }
  return getStudioLesson(lessonId)
}

// only drafts nobody has watched. The rest of the list closes the gap
export const deleteLesson = async (lessonId: string) => {
  const currentUser = await requireUser()
  const { lesson } = await loadEditableLesson(currentUser, lessonId)

  if (lesson.status !== 'draft')
    throw new ValidationError({ status: 'not_draft' })
  if (lesson.progressCount > 0)
    throw new ValidationError({ status: 'has_learners' })

  const assetId = await findOwnedAssetId(lessonId)

  await db.transaction(async (tx) => {
    await tx.delete(lessons).where(eq(lessons.id, lessonId))
    await tx
      .update(lessons)
      .set({ position: sql`${lessons.position} - 1` })
      .where(
        and(
          eq(lessons.courseId, lesson.courseId),
          gt(lessons.position, lesson.position),
        ),
      )
  })

  if (assetId) await deleteAsset(assetId)

  return lessonId
}

// the whole new order, every lesson of the course exactly once
export const reorderLessons = async (courseId: string, lessonIds: string[]) => {
  const currentUser = await requireUser()
  const course = await loadEditableCourse(currentUser, courseId)

  const current = await db
    .select({ id: lessons.id })
    .from(lessons)
    .where(eq(lessons.courseId, courseId))
  const sameLessons =
    lessonIds.length === current.length &&
    new Set(lessonIds).size === lessonIds.length &&
    current.every(({ id }) => lessonIds.includes(id))
  if (!sameLessons) throw new ValidationError({ lessonIds: 'invalid_value' })

  await db.transaction(async (tx) => {
    for (const [position, id] of lessonIds.entries()) {
      await tx.update(lessons).set({ position }).where(eq(lessons.id, id))
    }
  })

  if (course.status === 'published') refreshPublicCourse(courseId)
  return loadEditableCourse(currentUser, courseId)
}

// A new upload for the lesson's video. Drafts only, so learners never lose a video mid-course
export const createVideoUpload = async (lessonId: string) => {
  const currentUser = await requireUser()
  const { lesson } = await loadEditableLesson(currentUser, lessonId)
  if (lesson.status !== 'draft') throw new ValidationError({ video: 'locked' })

  const replacedAssetId = await findOwnedAssetId(lessonId)
  const upload = await createDirectUpload()

  await db
    .insert(videos)
    .values({ lessonId, muxUploadId: upload.id })
    .onConflictDoUpdate({
      target: videos.lessonId,
      set: {
        muxUploadId: upload.id,
        muxAssetId: null,
        muxPlaybackId: null,
        status: 'waiting_for_upload',
        durationSeconds: null,
        aspectRatio: null,
        captionsStatus: 'none',
        captionTrackId: null,
        errorMessage: null,
        isSample: false,
      },
    })

  // only once the new upload is saved, so a failure never leaves the lesson pointing at nothing
  if (replacedAssetId) await deleteAsset(replacedAssetId)

  return { url: upload.url, lesson: await getStudioLesson(lessonId) }
}
