export const typeDefs = /* GraphQL */ `
  enum CourseStatus {
    DRAFT
    PUBLISHED
    ARCHIVED
  }

  enum CourseAccess {
    FREE
    PREMIUM
  }

  enum CourseCategory {
    DEVELOPMENT
    DESIGN
    BUSINESS
    MARKETING
    PHOTO_VIDEO
    PERSONAL_DEVELOPMENT
  }

  enum CourseLanguage {
    EN
    AR
  }

  enum CourseLevel {
    BEGINNER
    INTERMEDIATE
    ADVANCED
  }

  enum PublishBlocker {
    DESCRIPTION
    COVER
    LESSONS
  }

  type Instructor {
    id: ID!
    name: String!
  }

  type Course {
    id: ID!
    slug: String!
    title: String!
    description: String!
    category: CourseCategory!
    language: CourseLanguage!
    level: CourseLevel!
    status: CourseStatus!
    access: CourseAccess!
    instructor: Instructor!
    lessonCount: Int!
    enrolmentCount: Int!
    updatedAt: String!
    "What the course still needs before it can be published. Empty means it's ready"
    publishBlockers: [PublishBlocker!]!
    "A signed imgix URL, 1280 wide"
    coverUrl: String
    lessons: [Lesson!]!
  }

  input CourseDetailsInput {
    title: String!
    slug: String!
    description: String!
    category: CourseCategory!
    language: CourseLanguage!
    level: CourseLevel!
    access: CourseAccess!
    "Admins only. Instructors are credited to themselves"
    instructorId: ID
  }

  type UploadField {
    name: String!
    value: String!
  }

  "A one-time form to send a file straight to S3"
  type CoverUpload {
    url: String!
    key: String!
    fields: [UploadField!]!
  }

  input CoverUploadInput {
    contentType: String!
    size: Int!
  }

  enum LessonStatus {
    DRAFT
    PUBLISHED
    ARCHIVED
  }

  enum VideoStatus {
    WAITING_FOR_UPLOAD
    PROCESSING
    READY
    ERRORED
  }

  type Lesson {
    id: ID!
    courseId: ID!
    slug: String!
    title: String!
    description: String!
    position: Int!
    isFreePreview: Boolean!
    status: LessonStatus!
    "Null until a video is uploaded"
    videoStatus: VideoStatus
    durationSeconds: Int
    "Learners have progress on it, so it can't be deleted or moved back to draft"
    hasLearners: Boolean!
  }

  input LessonDetailsInput {
    title: String!
    slug: String!
    description: String!
    isFreePreview: Boolean!
  }

  type VideoUpload {
    "Where the browser sends the file. Mux tells us by webhook when it's ready"
    url: String!
    "The lesson, now waiting for the new file"
    lesson: Lesson!
  }

  type Query {
    "Courses you can edit: your own, or every course for an admin"
    studioCourses: [Course!]!
    "One course you can edit"
    studioCourse(id: ID!): Course!
    "Everyone you can credit on a course. Admins only"
    instructors: [Instructor!]!
    studioLesson(id: ID!): Lesson!
  }

  type Mutation {
    "Creates a draft course"
    createCourse(input: CourseDetailsInput!): Course!
    updateCourse(id: ID!, input: CourseDetailsInput!): Course!
    "An instructor without an account. Admins only"
    createInstructor(name: String!): Instructor!
    "Publish, archive, or move back to draft"
    setCourseStatus(id: ID!, status: CourseStatus!): Course!
    createCoverUpload(courseId: ID!, input: CoverUploadInput!): CoverUpload!
    "Saves an uploaded cover on the course"
    setCourseCover(courseId: ID!, key: String!): Course!
    createLesson(courseId: ID!, input: LessonDetailsInput!): Lesson!
    updateLesson(id: ID!, input: LessonDetailsInput!): Lesson!
    setLessonStatus(id: ID!, status: LessonStatus!): Lesson!
    "Returns the deleted lesson's id"
    deleteLesson(id: ID!): ID!
    "Every lesson of the course, in the new order"
    reorderLessons(courseId: ID!, lessonIds: [ID!]!): Course!
    createVideoUpload(lessonId: ID!): VideoUpload!
  }
`
