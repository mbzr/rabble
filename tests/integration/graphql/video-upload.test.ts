import { eq } from 'drizzle-orm'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { db } from '@/db'
import { videos } from '@/db/schema/videos'
import { signInAs, signOut } from '@/tests/auth'
import { createCourse, createLesson, createUser } from '@/tests/factories'
import { executeGraphQL } from '@/tests/graphql'

const { createDirectUpload, deleteAsset } = vi.hoisted(() => ({
  createDirectUpload: vi.fn(async () => {
    const id = `upload-${crypto.randomUUID()}`
    return { id, url: `https://storage.example.com/${id}` }
  }),
  deleteAsset: vi.fn(async () => undefined),
}))

vi.mock('@/lib/server/mux', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  createDirectUpload,
  deleteAsset,
}))

const CREATE_UPLOAD = /* GraphQL */ `
  mutation CreateVideoUpload($lessonId: ID!) {
    createVideoUpload(lessonId: $lessonId) {
      url
    }
  }
`

const ownedCourse = async () => {
  const owner = await createUser({ role: 'instructor' })
  await signInAs(owner)
  return createCourse({ owner })
}

describe('uploading a lesson video', () => {
  afterEach(() => signOut())

  test('a draft gets an upload url and waits for the file', async () => {
    const lesson = await createLesson({
      course: await ownedCourse(),
      status: 'draft',
    })

    const result = await executeGraphQL(CREATE_UPLOAD, { lessonId: lesson.id })

    expect(result.data.createVideoUpload.url).toMatch(
      /^https:\/\/storage\.example\.com\//,
    )
    const [video] = await db
      .select()
      .from(videos)
      .where(eq(videos.lessonId, lesson.id))
    expect(video).toMatchObject({ status: 'waiting_for_upload' })
  })

  test('replacing a video deletes the old Mux asset', async () => {
    const oldAssetId = `asset-${crypto.randomUUID()}`
    const lesson = await createLesson({
      course: await ownedCourse(),
      status: 'draft',
      video: { muxAssetId: oldAssetId },
    })

    await executeGraphQL(CREATE_UPLOAD, { lessonId: lesson.id })

    expect(deleteAsset).toHaveBeenCalledWith(oldAssetId)
    const [video] = await db
      .select()
      .from(videos)
      .where(eq(videos.lessonId, lesson.id))
    expect(video).toMatchObject({
      status: 'waiting_for_upload',
      muxPlaybackId: null,
    })
  })

  test("a published lesson's video can't be replaced", async () => {
    const lesson = await createLesson({
      course: await ownedCourse(),
      video: {},
    })

    const result = await executeGraphQL(CREATE_UPLOAD, { lessonId: lesson.id })

    expect(result.errors[0].extensions.fieldErrors).toEqual({ video: 'locked' })
  })
})
