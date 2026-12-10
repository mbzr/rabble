import { graphql } from '@/lib/graphql/generated/client'

export const StudioCourseRowFragment = graphql(`
  fragment StudioCourseRow on Course {
    id
    title
    status
    access
    lessonCount
    enrolmentCount
    updatedAt
  }
`)

export const StudioCoursesQuery = graphql(`
  query StudioCourses {
    studioCourses {
      id
      ...StudioCourseRow
    }
  }
`)

// the fields the course form edits
export const CourseEditorFieldsFragment = graphql(`
  fragment CourseEditorFields on Course {
    id
    slug
    title
    description
    category
    language
    level
    access
    status
    instructor {
      id
      name
    }
  }
`)

export const CourseEditorQuery = graphql(`
  query CourseEditor($id: ID!) {
    studioCourse(id: $id) {
      id
      ...CourseEditorFields
      ...CoursePublishingFields
      ...CourseCoverFields
      ...CourseLessonsFields
    }
  }
`)

export const InstructorsQuery = graphql(`
  query Instructors {
    instructors {
      id
      name
    }
  }
`)

export const CreateCourseMutation = graphql(`
  mutation CreateCourse($input: CourseDetailsInput!) {
    createCourse(input: $input) {
      id
      ...CourseEditorFields
      ...StudioCourseRow
    }
  }
`)

export const UpdateCourseMutation = graphql(`
  mutation UpdateCourse($id: ID!, $input: CourseDetailsInput!) {
    updateCourse(id: $id, input: $input) {
      id
      ...CourseEditorFields
      ...StudioCourseRow
      ...CoursePublishingFields
    }
  }
`)

export const CreateInstructorMutation = graphql(`
  mutation CreateInstructor($name: String!) {
    createInstructor(name: $name) {
      id
      name
    }
  }
`)

export const CoursePublishingFieldsFragment = graphql(`
  fragment CoursePublishingFields on Course {
    id
    status
    enrolmentCount
    publishBlockers
  }
`)

export const SetCourseStatusMutation = graphql(`
  mutation SetCourseStatus($id: ID!, $status: CourseStatus!) {
    setCourseStatus(id: $id, status: $status) {
      id
      ...CoursePublishingFields
      ...StudioCourseRow
    }
  }
`)

export const CourseCoverFieldsFragment = graphql(`
  fragment CourseCoverFields on Course {
    id
    coverUrl
  }
`)

export const CreateCoverUploadMutation = graphql(`
  mutation CreateCoverUpload($courseId: ID!, $input: CoverUploadInput!) {
    createCoverUpload(courseId: $courseId, input: $input) {
      url
      key
      fields {
        name
        value
      }
    }
  }
`)

export const SetCourseCoverMutation = graphql(`
  mutation SetCourseCover($courseId: ID!, $key: String!) {
    setCourseCover(courseId: $courseId, key: $key) {
      id
      ...CourseCoverFields
      ...CoursePublishingFields
    }
  }
`)

// one row of the course's lesson list
export const LessonRowFragment = graphql(`
  fragment LessonRow on Lesson {
    id
    title
    status
    videoStatus
    durationSeconds
    isFreePreview
  }
`)

export const CourseLessonsFieldsFragment = graphql(`
  fragment CourseLessonsFields on Course {
    id
    lessons {
      id
      ...LessonRow
    }
  }
`)

// the fields the lesson form edits
export const LessonEditorFieldsFragment = graphql(`
  fragment LessonEditorFields on Lesson {
    id
    slug
    title
    description
    isFreePreview
    status
  }
`)

export const LessonPublishingFieldsFragment = graphql(`
  fragment LessonPublishingFields on Lesson {
    id
    status
    videoStatus
    hasLearners
  }
`)

export const LessonEditorQuery = graphql(`
  query LessonEditor($id: ID!) {
    studioLesson(id: $id) {
      id
      courseId
      ...LessonEditorFields
      ...LessonPublishingFields
      ...LessonVideoFields
    }
  }
`)

export const CreateLessonMutation = graphql(`
  mutation CreateLesson($courseId: ID!, $input: LessonDetailsInput!) {
    createLesson(courseId: $courseId, input: $input) {
      id
    }
  }
`)

export const UpdateLessonMutation = graphql(`
  mutation UpdateLesson($id: ID!, $input: LessonDetailsInput!) {
    updateLesson(id: $id, input: $input) {
      id
      ...LessonEditorFields
      ...LessonRow
    }
  }
`)

export const SetLessonStatusMutation = graphql(`
  mutation SetLessonStatus($id: ID!, $status: LessonStatus!) {
    setLessonStatus(id: $id, status: $status) {
      id
      ...LessonEditorFields
      ...LessonPublishingFields
      ...LessonRow
    }
  }
`)

export const DeleteLessonMutation = graphql(`
  mutation DeleteLesson($id: ID!) {
    deleteLesson(id: $id)
  }
`)

export const ReorderLessonsMutation = graphql(`
  mutation ReorderLessons($courseId: ID!, $lessonIds: [ID!]!) {
    reorderLessons(courseId: $courseId, lessonIds: $lessonIds) {
      id
      ...CourseLessonsFields
    }
  }
`)

export const LessonVideoFieldsFragment = graphql(`
  fragment LessonVideoFields on Lesson {
    id
    status
    videoStatus
    durationSeconds
  }
`)

// asked again every few seconds while Mux is working. LessonRow keeps the course's list current too
export const LessonVideoStatusQuery = graphql(`
  query LessonVideoStatus($id: ID!) {
    studioLesson(id: $id) {
      id
      ...LessonVideoFields
      ...LessonPublishingFields
      ...LessonRow
    }
  }
`)

export const CreateVideoUploadMutation = graphql(`
  mutation CreateVideoUpload($lessonId: ID!) {
    createVideoUpload(lessonId: $lessonId) {
      url
      lesson {
        id
        ...LessonVideoFields
        ...LessonPublishingFields
        ...LessonRow
      }
    }
  }
`)
