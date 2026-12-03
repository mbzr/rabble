import { signInAs, signOut } from '@/tests/auth'
import { createCourse, createUser } from '@/tests/factories'
import { executeGraphQL } from '@/tests/graphql'
import { afterEach, describe, expect, test } from 'vitest'

const CREATE_UPLOAD = /* GraphQL */ `
  mutation CreateCoverUpload($courseId: ID!, $input: CoverUploadInput!) {
    createCoverUpload(courseId: $courseId, input: $input) {
      key
      fields {
        name
        value
      }
    }
  }
`

const SET_COVER = /* GraphQL */ `
  mutation SetCourseCover($courseId: ID!, $key: String!) {
    setCourseCover(courseId: $courseId, key: $key) {
      publishBlockers
    }
  }
`

const signInAsOwner = async () => {
  const owner = await createUser({ role: 'instructor' })
  const course = await createCourse({ owner })
  await signInAs(owner)
  return course
}

describe('cover uploads', () => {
  afterEach(() => signOut())

  // uploads took any file, and used the user's filename in the S3 key
  test('refuses a PDF', async () => {
    const course = await signInAsOwner()

    const result = await executeGraphQL(CREATE_UPLOAD, {
      courseId: course.id,
      input: { contentType: 'application/pdf', size: 1000 },
    })

    expect(result.errors[0].extensions.fieldErrors).toEqual({
      contentType: 'invalid_value',
    })
  })

  test('refuses a 6 MB image', async () => {
    const course = await signInAsOwner()

    const result = await executeGraphQL(CREATE_UPLOAD, {
      courseId: course.id,
      input: { contentType: 'image/jpeg', size: 6 * 1024 * 1024 },
    })

    expect(result.errors[0].extensions.fieldErrors).toEqual({ size: 'too_big' })
  })

  test('a JPEG gets a form for a random key in the course folder', async () => {
    const course = await signInAsOwner()

    const result = await executeGraphQL(CREATE_UPLOAD, {
      courseId: course.id,
      input: { contentType: 'image/jpeg', size: 200_000 },
    })

    const upload = result.data.createCoverUpload
    expect(upload.key).toMatch(
      new RegExp(`^courses/${course.id}/[0-9a-f-]{36}\\.jpg$`),
    )
    expect(upload.fields).toContainEqual({
      name: 'Content-Type',
      value: 'image/jpeg',
    })
  })

  test("another instructor can't upload a cover", async () => {
    const course = await createCourse({
      owner: await createUser({ role: 'instructor' }),
    })
    await signInAs(await createUser({ role: 'instructor' }))

    const result = await executeGraphQL(CREATE_UPLOAD, {
      courseId: course.id,
      input: { contentType: 'image/jpeg', size: 1000 },
    })

    expect(result.errors[0].extensions.code).toBe('FORBIDDEN')
  })

  test("a course can't use another course's image", async () => {
    const course = await signInAsOwner()

    const result = await executeGraphQL(SET_COVER, {
      courseId: course.id,
      key: `courses/${crypto.randomUUID()}/${crypto.randomUUID()}.jpg`,
    })

    expect(result.errors[0].extensions.fieldErrors).toEqual({
      key: 'invalid_format',
    })
  })
})
