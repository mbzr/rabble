import {
  createCourse,
  createCoverUpload,
  getPublishBlockers,
  getStudioCourse,
  listStudioCourses,
  setCourseCover,
  setCourseStatus,
  updateCourse,
} from '@/lib/server/courses'
import { createInstructor, listInstructors } from '@/lib/server/instructors'
import type { Resolvers } from './generated/resolvers'
import { coverUrl } from '../server/images'
import {
  createLesson,
  createVideoUpload,
  deleteLesson,
  getStudioLesson,
  listCourseLessons,
  reorderLessons,
  setLessonStatus,
  updateLesson,
} from '../server/lessons'

export const resolvers: Resolvers = {
  Query: {
    studioCourses: () => listStudioCourses(),
    studioCourse: (_parent, { id }) => getStudioCourse(id),
    instructors: () => listInstructors(),
    studioLesson: (_parent, { id }) => getStudioLesson(id),
  },
  Mutation: {
    createCourse: (_parent, { input }) => createCourse(input),
    updateCourse: (_parent, { id, input }) => updateCourse(id, input),
    createInstructor: (_parent, { name }) => createInstructor(name),
    setCourseStatus: (_parent, { id, status }) => setCourseStatus(id, status),
    createCoverUpload: (_parent, { courseId, input }) =>
      createCoverUpload(courseId, input),
    setCourseCover: (_parent, { courseId, key }) =>
      setCourseCover(courseId, key),
    createLesson: (_parent, { courseId, input }) =>
      createLesson(courseId, input),
    updateLesson: (_parent, { id, input }) => updateLesson(id, input),
    setLessonStatus: (_parent, { id, status }) => setLessonStatus(id, status),
    deleteLesson: (_parent, { id }) => deleteLesson(id),
    reorderLessons: (_parent, { courseId, lessonIds }) =>
      reorderLessons(courseId, lessonIds),
    createVideoUpload: (_parent, { lessonId }) => createVideoUpload(lessonId),
  },
  Course: {
    updatedAt: (course) => course.updatedAt.toISOString(),
    instructor: (course) => ({
      id: course.instructorId,
      name: course.instructorName,
    }),
    publishBlockers: (course) => getPublishBlockers(course),
    coverUrl: (course) =>
      course.coverImageKey ? coverUrl(course.coverImageKey) : null,
    lessons: (course) => listCourseLessons(course.id),
  },
  Lesson: {
    hasLearners: (lesson) => lesson.progressCount > 0,
  },
  LessonStatus: {
    DRAFT: 'draft',
    PUBLISHED: 'published',
    ARCHIVED: 'archived',
  },
  VideoStatus: {
    WAITING_FOR_UPLOAD: 'waiting_for_upload',
    PROCESSING: 'processing',
    READY: 'ready',
    ERRORED: 'errored',
  },
  PublishBlocker: {
    DESCRIPTION: 'description',
    COVER: 'cover',
    LESSONS: 'lessons',
  },
  // graphQL enum values are uppercase, the database values are lowercase
  CourseStatus: {
    DRAFT: 'draft',
    PUBLISHED: 'published',
    ARCHIVED: 'archived',
  },
  CourseAccess: { FREE: 'free', PREMIUM: 'premium' },
  CourseCategory: {
    DEVELOPMENT: 'development',
    DESIGN: 'design',
    BUSINESS: 'business',
    MARKETING: 'marketing',
    PHOTO_VIDEO: 'photo-video',
    PERSONAL_DEVELOPMENT: 'personal-development',
  },
  CourseLanguage: { EN: 'en', AR: 'ar' },
  CourseLevel: {
    BEGINNER: 'beginner',
    INTERMEDIATE: 'intermediate',
    ADVANCED: 'advanced',
  },
}
