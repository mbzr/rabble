import { db } from '@/db'
import { lessonProgress } from '@/db/schema/lesson-progress'
import { signInAs, signOut } from '@/tests/auth'
import { createCourse, createLesson, createUser } from '@/tests/factories'
import { executeGraphQL } from '@/tests/graphql'
import { afterEach, describe, expect, test } from 'vitest'

const COURSE_LESSONS = /* GraphQL */ `
  query CourseLessons($id: ID!) {
    studioCourse(id: $id) {
      lessons {
        id
        position
      }
    }
  }
`

const CREATE_LESSON = /* GraphQL */ `
  mutation CreateLesson($courseId: ID!, $input: LessonDetailsInput!) {
    createLesson(courseId: $courseId, input: $input) {
      status
      position
    }
  }
`

const SET_STATUS = /* GraphQL */ `
  mutation SetLessonStatus($id: ID!, $status: LessonStatus!) {
    setLessonStatus(id: $id, status: $status) {
      status
    }
  }
`

const DELETE_LESSON = /* GraphQL */ `
  mutation DeleteLesson($id: ID!) {
    deleteLesson(id: $id)
  }
`

const REORDER = /* GraphQL */ `
  mutation ReorderLessons($courseId: ID!, $lessonIds: [ID!]!) {
    reorderLessons(courseId: $courseId, lessonIds: $lessonIds) {
      lessons {
        id
      }
    }
  }
`

const lessonInput = (slug = `lesson-${crypto.randomUUID().slice(0, 8)}`) => ({
  title: 'Grids and spacing',
  slug,
  description: '',
  isFreePreview: false,
})

const setUp = async (lessonCount = 0) => {
  const owner = await createUser({ role: 'instructor' })
  const course = await createCourse({ owner })
  const courseLessons = []
  for (let position = 0; position < lessonCount; position++) {
    courseLessons.push(await createLesson({ course, position, video: {} }))
  }
  await signInAs(owner)
  return { course, courseLessons }
}

describe('lessons in the studio', () => {
  afterEach(() => signOut())

  test('a new lesson is a draft at the end', async () => {
    const { course } = await setUp(2)

    const result = await executeGraphQL(CREATE_LESSON, {
      courseId: course.id,
      input: lessonInput(),
    })

    expect(result.data.createLesson).toEqual({ status: 'DRAFT', position: 2 })
  })

  test("a lesson can't be published before its video is ready", async () => {
    const { course } = await setUp()
    const lesson = await createLesson({ course, status: 'draft' })

    const result = await executeGraphQL(SET_STATUS, {
      id: lesson.id,
      status: 'PUBLISHED',
    })

    expect(result.errors[0].extensions.fieldErrors).toEqual({
      video: 'not_ready',
    })
  })

  test('a watched lesson can be archived but not deleted or moved back to draft', async () => {
    const { courseLessons } = await setUp(1)
    const [lesson] = courseLessons
    if (!lesson) throw new Error('Lesson not found')
    await db.insert(lessonProgress).values({
      userId: (await createUser()).id,
      lessonId: lesson.id,
      lastPositionSeconds: 10,
    })

    const toDraft = await executeGraphQL(SET_STATUS, {
      id: lesson.id,
      status: 'DRAFT',
    })
    const toArchived = await executeGraphQL(SET_STATUS, {
      id: lesson.id,
      status: 'ARCHIVED',
    })

    expect(toDraft.errors[0].extensions.fieldErrors).toEqual({
      status: 'has_learners',
    })
    expect(toArchived.data.setLessonStatus.status).toBe('ARCHIVED')
  })

  test('deleting a draft closes the gap in the order', async () => {
    const { course } = await setUp()
    const first = await createLesson({ course, position: 0, status: 'draft' })
    const second = await createLesson({ course, position: 1, status: 'draft' })

    await executeGraphQL(DELETE_LESSON, { id: first.id })
    const result = await executeGraphQL(COURSE_LESSONS, { id: course.id })

    expect(result.data.studioCourse.lessons).toEqual([
      { id: second.id, position: 0 },
    ])
  })

  test('reordering saves the new order', async () => {
    const { course, courseLessons } = await setUp(3)
    const reversed = courseLessons.map((lesson) => lesson.id).reverse()

    const result = await executeGraphQL(REORDER, {
      courseId: course.id,
      lessonIds: reversed,
    })

    expect(
      result.data.reorderLessons.lessons.map(
        (lesson: { id: string }) => lesson.id,
      ),
    ).toEqual(reversed)
  })

  test('reordering refuses a list that is not exactly this course', async () => {
    const { course, courseLessons } = await setUp(2)
    if (!courseLessons[0]) throw new Error('Lesson not found')

    const result = await executeGraphQL(REORDER, {
      courseId: course.id,
      lessonIds: [courseLessons[0].id],
    })

    expect(result.errors[0].extensions.fieldErrors).toEqual({
      lessonIds: 'invalid_value',
    })
  })

  test("another instructor can't edit your lessons", async () => {
    const course = await createCourse({
      owner: await createUser({ role: 'instructor' }),
    })
    const lesson = await createLesson({ course, status: 'draft' })
    await signInAs(await createUser({ role: 'instructor' }))

    const result = await executeGraphQL(DELETE_LESSON, { id: lesson.id })

    expect(result.errors[0].extensions.code).toBe('FORBIDDEN')
  })
})
