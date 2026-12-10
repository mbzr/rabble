/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment StudioCourseRow on Course {\n    id\n    title\n    status\n    access\n    lessonCount\n    enrolmentCount\n    updatedAt\n  }\n": typeof types.StudioCourseRowFragmentDoc,
    "\n  query StudioCourses {\n    studioCourses {\n      id\n      ...StudioCourseRow\n    }\n  }\n": typeof types.StudioCoursesDocument,
    "\n  fragment CourseEditorFields on Course {\n    id\n    slug\n    title\n    description\n    category\n    language\n    level\n    access\n    status\n    instructor {\n      id\n      name\n    }\n  }\n": typeof types.CourseEditorFieldsFragmentDoc,
    "\n  query CourseEditor($id: ID!) {\n    studioCourse(id: $id) {\n      id\n      ...CourseEditorFields\n      ...CoursePublishingFields\n      ...CourseCoverFields\n      ...CourseLessonsFields\n    }\n  }\n": typeof types.CourseEditorDocument,
    "\n  query Instructors {\n    instructors {\n      id\n      name\n    }\n  }\n": typeof types.InstructorsDocument,
    "\n  mutation CreateCourse($input: CourseDetailsInput!) {\n    createCourse(input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n    }\n  }\n": typeof types.CreateCourseDocument,
    "\n  mutation UpdateCourse($id: ID!, $input: CourseDetailsInput!) {\n    updateCourse(id: $id, input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n      ...CoursePublishingFields\n    }\n  }\n": typeof types.UpdateCourseDocument,
    "\n  mutation CreateInstructor($name: String!) {\n    createInstructor(name: $name) {\n      id\n      name\n    }\n  }\n": typeof types.CreateInstructorDocument,
    "\n  fragment CoursePublishingFields on Course {\n    id\n    status\n    enrolmentCount\n    publishBlockers\n  }\n": typeof types.CoursePublishingFieldsFragmentDoc,
    "\n  mutation SetCourseStatus($id: ID!, $status: CourseStatus!) {\n    setCourseStatus(id: $id, status: $status) {\n      id\n      ...CoursePublishingFields\n      ...StudioCourseRow\n    }\n  }\n": typeof types.SetCourseStatusDocument,
    "\n  fragment CourseCoverFields on Course {\n    id\n    coverUrl\n  }\n": typeof types.CourseCoverFieldsFragmentDoc,
    "\n  mutation CreateCoverUpload($courseId: ID!, $input: CoverUploadInput!) {\n    createCoverUpload(courseId: $courseId, input: $input) {\n      url\n      key\n      fields {\n        name\n        value\n      }\n    }\n  }\n": typeof types.CreateCoverUploadDocument,
    "\n  mutation SetCourseCover($courseId: ID!, $key: String!) {\n    setCourseCover(courseId: $courseId, key: $key) {\n      id\n      ...CourseCoverFields\n      ...CoursePublishingFields\n    }\n  }\n": typeof types.SetCourseCoverDocument,
    "\n  fragment LessonRow on Lesson {\n    id\n    title\n    status\n    videoStatus\n    durationSeconds\n    isFreePreview\n  }\n": typeof types.LessonRowFragmentDoc,
    "\n  fragment CourseLessonsFields on Course {\n    id\n    lessons {\n      id\n      ...LessonRow\n    }\n  }\n": typeof types.CourseLessonsFieldsFragmentDoc,
    "\n  fragment LessonEditorFields on Lesson {\n    id\n    slug\n    title\n    description\n    isFreePreview\n    status\n  }\n": typeof types.LessonEditorFieldsFragmentDoc,
    "\n  fragment LessonPublishingFields on Lesson {\n    id\n    status\n    videoStatus\n    hasLearners\n  }\n": typeof types.LessonPublishingFieldsFragmentDoc,
    "\n  query LessonEditor($id: ID!) {\n    studioLesson(id: $id) {\n      id\n      courseId\n      ...LessonEditorFields\n      ...LessonPublishingFields\n      ...LessonVideoFields\n    }\n  }\n": typeof types.LessonEditorDocument,
    "\n  mutation CreateLesson($courseId: ID!, $input: LessonDetailsInput!) {\n    createLesson(courseId: $courseId, input: $input) {\n      id\n    }\n  }\n": typeof types.CreateLessonDocument,
    "\n  mutation UpdateLesson($id: ID!, $input: LessonDetailsInput!) {\n    updateLesson(id: $id, input: $input) {\n      id\n      ...LessonEditorFields\n      ...LessonRow\n    }\n  }\n": typeof types.UpdateLessonDocument,
    "\n  mutation SetLessonStatus($id: ID!, $status: LessonStatus!) {\n    setLessonStatus(id: $id, status: $status) {\n      id\n      ...LessonEditorFields\n      ...LessonPublishingFields\n      ...LessonRow\n    }\n  }\n": typeof types.SetLessonStatusDocument,
    "\n  mutation DeleteLesson($id: ID!) {\n    deleteLesson(id: $id)\n  }\n": typeof types.DeleteLessonDocument,
    "\n  mutation ReorderLessons($courseId: ID!, $lessonIds: [ID!]!) {\n    reorderLessons(courseId: $courseId, lessonIds: $lessonIds) {\n      id\n      ...CourseLessonsFields\n    }\n  }\n": typeof types.ReorderLessonsDocument,
    "\n  fragment LessonVideoFields on Lesson {\n    id\n    status\n    videoStatus\n    durationSeconds\n  }\n": typeof types.LessonVideoFieldsFragmentDoc,
    "\n  query LessonVideoStatus($id: ID!) {\n    studioLesson(id: $id) {\n      id\n      ...LessonVideoFields\n      ...LessonPublishingFields\n      ...LessonRow\n    }\n  }\n": typeof types.LessonVideoStatusDocument,
    "\n  mutation CreateVideoUpload($lessonId: ID!) {\n    createVideoUpload(lessonId: $lessonId) {\n      url\n      lesson {\n        id\n        ...LessonVideoFields\n        ...LessonPublishingFields\n        ...LessonRow\n      }\n    }\n  }\n": typeof types.CreateVideoUploadDocument,
};
const documents: Documents = {
    "\n  fragment StudioCourseRow on Course {\n    id\n    title\n    status\n    access\n    lessonCount\n    enrolmentCount\n    updatedAt\n  }\n": types.StudioCourseRowFragmentDoc,
    "\n  query StudioCourses {\n    studioCourses {\n      id\n      ...StudioCourseRow\n    }\n  }\n": types.StudioCoursesDocument,
    "\n  fragment CourseEditorFields on Course {\n    id\n    slug\n    title\n    description\n    category\n    language\n    level\n    access\n    status\n    instructor {\n      id\n      name\n    }\n  }\n": types.CourseEditorFieldsFragmentDoc,
    "\n  query CourseEditor($id: ID!) {\n    studioCourse(id: $id) {\n      id\n      ...CourseEditorFields\n      ...CoursePublishingFields\n      ...CourseCoverFields\n      ...CourseLessonsFields\n    }\n  }\n": types.CourseEditorDocument,
    "\n  query Instructors {\n    instructors {\n      id\n      name\n    }\n  }\n": types.InstructorsDocument,
    "\n  mutation CreateCourse($input: CourseDetailsInput!) {\n    createCourse(input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n    }\n  }\n": types.CreateCourseDocument,
    "\n  mutation UpdateCourse($id: ID!, $input: CourseDetailsInput!) {\n    updateCourse(id: $id, input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n      ...CoursePublishingFields\n    }\n  }\n": types.UpdateCourseDocument,
    "\n  mutation CreateInstructor($name: String!) {\n    createInstructor(name: $name) {\n      id\n      name\n    }\n  }\n": types.CreateInstructorDocument,
    "\n  fragment CoursePublishingFields on Course {\n    id\n    status\n    enrolmentCount\n    publishBlockers\n  }\n": types.CoursePublishingFieldsFragmentDoc,
    "\n  mutation SetCourseStatus($id: ID!, $status: CourseStatus!) {\n    setCourseStatus(id: $id, status: $status) {\n      id\n      ...CoursePublishingFields\n      ...StudioCourseRow\n    }\n  }\n": types.SetCourseStatusDocument,
    "\n  fragment CourseCoverFields on Course {\n    id\n    coverUrl\n  }\n": types.CourseCoverFieldsFragmentDoc,
    "\n  mutation CreateCoverUpload($courseId: ID!, $input: CoverUploadInput!) {\n    createCoverUpload(courseId: $courseId, input: $input) {\n      url\n      key\n      fields {\n        name\n        value\n      }\n    }\n  }\n": types.CreateCoverUploadDocument,
    "\n  mutation SetCourseCover($courseId: ID!, $key: String!) {\n    setCourseCover(courseId: $courseId, key: $key) {\n      id\n      ...CourseCoverFields\n      ...CoursePublishingFields\n    }\n  }\n": types.SetCourseCoverDocument,
    "\n  fragment LessonRow on Lesson {\n    id\n    title\n    status\n    videoStatus\n    durationSeconds\n    isFreePreview\n  }\n": types.LessonRowFragmentDoc,
    "\n  fragment CourseLessonsFields on Course {\n    id\n    lessons {\n      id\n      ...LessonRow\n    }\n  }\n": types.CourseLessonsFieldsFragmentDoc,
    "\n  fragment LessonEditorFields on Lesson {\n    id\n    slug\n    title\n    description\n    isFreePreview\n    status\n  }\n": types.LessonEditorFieldsFragmentDoc,
    "\n  fragment LessonPublishingFields on Lesson {\n    id\n    status\n    videoStatus\n    hasLearners\n  }\n": types.LessonPublishingFieldsFragmentDoc,
    "\n  query LessonEditor($id: ID!) {\n    studioLesson(id: $id) {\n      id\n      courseId\n      ...LessonEditorFields\n      ...LessonPublishingFields\n      ...LessonVideoFields\n    }\n  }\n": types.LessonEditorDocument,
    "\n  mutation CreateLesson($courseId: ID!, $input: LessonDetailsInput!) {\n    createLesson(courseId: $courseId, input: $input) {\n      id\n    }\n  }\n": types.CreateLessonDocument,
    "\n  mutation UpdateLesson($id: ID!, $input: LessonDetailsInput!) {\n    updateLesson(id: $id, input: $input) {\n      id\n      ...LessonEditorFields\n      ...LessonRow\n    }\n  }\n": types.UpdateLessonDocument,
    "\n  mutation SetLessonStatus($id: ID!, $status: LessonStatus!) {\n    setLessonStatus(id: $id, status: $status) {\n      id\n      ...LessonEditorFields\n      ...LessonPublishingFields\n      ...LessonRow\n    }\n  }\n": types.SetLessonStatusDocument,
    "\n  mutation DeleteLesson($id: ID!) {\n    deleteLesson(id: $id)\n  }\n": types.DeleteLessonDocument,
    "\n  mutation ReorderLessons($courseId: ID!, $lessonIds: [ID!]!) {\n    reorderLessons(courseId: $courseId, lessonIds: $lessonIds) {\n      id\n      ...CourseLessonsFields\n    }\n  }\n": types.ReorderLessonsDocument,
    "\n  fragment LessonVideoFields on Lesson {\n    id\n    status\n    videoStatus\n    durationSeconds\n  }\n": types.LessonVideoFieldsFragmentDoc,
    "\n  query LessonVideoStatus($id: ID!) {\n    studioLesson(id: $id) {\n      id\n      ...LessonVideoFields\n      ...LessonPublishingFields\n      ...LessonRow\n    }\n  }\n": types.LessonVideoStatusDocument,
    "\n  mutation CreateVideoUpload($lessonId: ID!) {\n    createVideoUpload(lessonId: $lessonId) {\n      url\n      lesson {\n        id\n        ...LessonVideoFields\n        ...LessonPublishingFields\n        ...LessonRow\n      }\n    }\n  }\n": types.CreateVideoUploadDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment StudioCourseRow on Course {\n    id\n    title\n    status\n    access\n    lessonCount\n    enrolmentCount\n    updatedAt\n  }\n"): (typeof documents)["\n  fragment StudioCourseRow on Course {\n    id\n    title\n    status\n    access\n    lessonCount\n    enrolmentCount\n    updatedAt\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query StudioCourses {\n    studioCourses {\n      id\n      ...StudioCourseRow\n    }\n  }\n"): (typeof documents)["\n  query StudioCourses {\n    studioCourses {\n      id\n      ...StudioCourseRow\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CourseEditorFields on Course {\n    id\n    slug\n    title\n    description\n    category\n    language\n    level\n    access\n    status\n    instructor {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  fragment CourseEditorFields on Course {\n    id\n    slug\n    title\n    description\n    category\n    language\n    level\n    access\n    status\n    instructor {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CourseEditor($id: ID!) {\n    studioCourse(id: $id) {\n      id\n      ...CourseEditorFields\n      ...CoursePublishingFields\n      ...CourseCoverFields\n      ...CourseLessonsFields\n    }\n  }\n"): (typeof documents)["\n  query CourseEditor($id: ID!) {\n    studioCourse(id: $id) {\n      id\n      ...CourseEditorFields\n      ...CoursePublishingFields\n      ...CourseCoverFields\n      ...CourseLessonsFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Instructors {\n    instructors {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  query Instructors {\n    instructors {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateCourse($input: CourseDetailsInput!) {\n    createCourse(input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n    }\n  }\n"): (typeof documents)["\n  mutation CreateCourse($input: CourseDetailsInput!) {\n    createCourse(input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateCourse($id: ID!, $input: CourseDetailsInput!) {\n    updateCourse(id: $id, input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n      ...CoursePublishingFields\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateCourse($id: ID!, $input: CourseDetailsInput!) {\n    updateCourse(id: $id, input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n      ...CoursePublishingFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateInstructor($name: String!) {\n    createInstructor(name: $name) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  mutation CreateInstructor($name: String!) {\n    createInstructor(name: $name) {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CoursePublishingFields on Course {\n    id\n    status\n    enrolmentCount\n    publishBlockers\n  }\n"): (typeof documents)["\n  fragment CoursePublishingFields on Course {\n    id\n    status\n    enrolmentCount\n    publishBlockers\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SetCourseStatus($id: ID!, $status: CourseStatus!) {\n    setCourseStatus(id: $id, status: $status) {\n      id\n      ...CoursePublishingFields\n      ...StudioCourseRow\n    }\n  }\n"): (typeof documents)["\n  mutation SetCourseStatus($id: ID!, $status: CourseStatus!) {\n    setCourseStatus(id: $id, status: $status) {\n      id\n      ...CoursePublishingFields\n      ...StudioCourseRow\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CourseCoverFields on Course {\n    id\n    coverUrl\n  }\n"): (typeof documents)["\n  fragment CourseCoverFields on Course {\n    id\n    coverUrl\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateCoverUpload($courseId: ID!, $input: CoverUploadInput!) {\n    createCoverUpload(courseId: $courseId, input: $input) {\n      url\n      key\n      fields {\n        name\n        value\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateCoverUpload($courseId: ID!, $input: CoverUploadInput!) {\n    createCoverUpload(courseId: $courseId, input: $input) {\n      url\n      key\n      fields {\n        name\n        value\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SetCourseCover($courseId: ID!, $key: String!) {\n    setCourseCover(courseId: $courseId, key: $key) {\n      id\n      ...CourseCoverFields\n      ...CoursePublishingFields\n    }\n  }\n"): (typeof documents)["\n  mutation SetCourseCover($courseId: ID!, $key: String!) {\n    setCourseCover(courseId: $courseId, key: $key) {\n      id\n      ...CourseCoverFields\n      ...CoursePublishingFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment LessonRow on Lesson {\n    id\n    title\n    status\n    videoStatus\n    durationSeconds\n    isFreePreview\n  }\n"): (typeof documents)["\n  fragment LessonRow on Lesson {\n    id\n    title\n    status\n    videoStatus\n    durationSeconds\n    isFreePreview\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CourseLessonsFields on Course {\n    id\n    lessons {\n      id\n      ...LessonRow\n    }\n  }\n"): (typeof documents)["\n  fragment CourseLessonsFields on Course {\n    id\n    lessons {\n      id\n      ...LessonRow\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment LessonEditorFields on Lesson {\n    id\n    slug\n    title\n    description\n    isFreePreview\n    status\n  }\n"): (typeof documents)["\n  fragment LessonEditorFields on Lesson {\n    id\n    slug\n    title\n    description\n    isFreePreview\n    status\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment LessonPublishingFields on Lesson {\n    id\n    status\n    videoStatus\n    hasLearners\n  }\n"): (typeof documents)["\n  fragment LessonPublishingFields on Lesson {\n    id\n    status\n    videoStatus\n    hasLearners\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query LessonEditor($id: ID!) {\n    studioLesson(id: $id) {\n      id\n      courseId\n      ...LessonEditorFields\n      ...LessonPublishingFields\n      ...LessonVideoFields\n    }\n  }\n"): (typeof documents)["\n  query LessonEditor($id: ID!) {\n    studioLesson(id: $id) {\n      id\n      courseId\n      ...LessonEditorFields\n      ...LessonPublishingFields\n      ...LessonVideoFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateLesson($courseId: ID!, $input: LessonDetailsInput!) {\n    createLesson(courseId: $courseId, input: $input) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation CreateLesson($courseId: ID!, $input: LessonDetailsInput!) {\n    createLesson(courseId: $courseId, input: $input) {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateLesson($id: ID!, $input: LessonDetailsInput!) {\n    updateLesson(id: $id, input: $input) {\n      id\n      ...LessonEditorFields\n      ...LessonRow\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateLesson($id: ID!, $input: LessonDetailsInput!) {\n    updateLesson(id: $id, input: $input) {\n      id\n      ...LessonEditorFields\n      ...LessonRow\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SetLessonStatus($id: ID!, $status: LessonStatus!) {\n    setLessonStatus(id: $id, status: $status) {\n      id\n      ...LessonEditorFields\n      ...LessonPublishingFields\n      ...LessonRow\n    }\n  }\n"): (typeof documents)["\n  mutation SetLessonStatus($id: ID!, $status: LessonStatus!) {\n    setLessonStatus(id: $id, status: $status) {\n      id\n      ...LessonEditorFields\n      ...LessonPublishingFields\n      ...LessonRow\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteLesson($id: ID!) {\n    deleteLesson(id: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteLesson($id: ID!) {\n    deleteLesson(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ReorderLessons($courseId: ID!, $lessonIds: [ID!]!) {\n    reorderLessons(courseId: $courseId, lessonIds: $lessonIds) {\n      id\n      ...CourseLessonsFields\n    }\n  }\n"): (typeof documents)["\n  mutation ReorderLessons($courseId: ID!, $lessonIds: [ID!]!) {\n    reorderLessons(courseId: $courseId, lessonIds: $lessonIds) {\n      id\n      ...CourseLessonsFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment LessonVideoFields on Lesson {\n    id\n    status\n    videoStatus\n    durationSeconds\n  }\n"): (typeof documents)["\n  fragment LessonVideoFields on Lesson {\n    id\n    status\n    videoStatus\n    durationSeconds\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query LessonVideoStatus($id: ID!) {\n    studioLesson(id: $id) {\n      id\n      ...LessonVideoFields\n      ...LessonPublishingFields\n      ...LessonRow\n    }\n  }\n"): (typeof documents)["\n  query LessonVideoStatus($id: ID!) {\n    studioLesson(id: $id) {\n      id\n      ...LessonVideoFields\n      ...LessonPublishingFields\n      ...LessonRow\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateVideoUpload($lessonId: ID!) {\n    createVideoUpload(lessonId: $lessonId) {\n      url\n      lesson {\n        id\n        ...LessonVideoFields\n        ...LessonPublishingFields\n        ...LessonRow\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateVideoUpload($lessonId: ID!) {\n    createVideoUpload(lessonId: $lessonId) {\n      url\n      lesson {\n        id\n        ...LessonVideoFields\n        ...LessonPublishingFields\n        ...LessonRow\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;