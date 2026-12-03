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
    "\n  query CourseEditor($id: ID!) {\n    studioCourse(id: $id) {\n      id\n      ...CourseEditorFields\n      ...CoursePublishingFields\n      ...CourseCoverFields\n    }\n  }\n": typeof types.CourseEditorDocument,
    "\n  query Instructors {\n    instructors {\n      id\n      name\n    }\n  }\n": typeof types.InstructorsDocument,
    "\n  mutation CreateCourse($input: CourseDetailsInput!) {\n    createCourse(input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n    }\n  }\n": typeof types.CreateCourseDocument,
    "\n  mutation UpdateCourse($id: ID!, $input: CourseDetailsInput!) {\n    updateCourse(id: $id, input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n      ...CoursePublishingFields\n    }\n  }\n": typeof types.UpdateCourseDocument,
    "\n  mutation CreateInstructor($name: String!) {\n    createInstructor(name: $name) {\n      id\n      name\n    }\n  }\n": typeof types.CreateInstructorDocument,
    "\n  fragment CoursePublishingFields on Course {\n    id\n    status\n    enrolmentCount\n    publishBlockers\n  }\n": typeof types.CoursePublishingFieldsFragmentDoc,
    "\n  mutation SetCourseStatus($id: ID!, $status: CourseStatus!) {\n    setCourseStatus(id: $id, status: $status) {\n      id\n      ...CoursePublishingFields\n      ...StudioCourseRow\n    }\n  }\n": typeof types.SetCourseStatusDocument,
    "\n  fragment CourseCoverFields on Course {\n    id\n    coverUrl\n  }\n": typeof types.CourseCoverFieldsFragmentDoc,
    "\n  mutation CreateCoverUpload($courseId: ID!, $input: CoverUploadInput!) {\n    createCoverUpload(courseId: $courseId, input: $input) {\n      url\n      key\n      fields {\n        name\n        value\n      }\n    }\n  }\n": typeof types.CreateCoverUploadDocument,
    "\n  mutation SetCourseCover($courseId: ID!, $key: String!) {\n    setCourseCover(courseId: $courseId, key: $key) {\n      id\n      ...CourseCoverFields\n      ...CoursePublishingFields\n    }\n  }\n": typeof types.SetCourseCoverDocument,
};
const documents: Documents = {
    "\n  fragment StudioCourseRow on Course {\n    id\n    title\n    status\n    access\n    lessonCount\n    enrolmentCount\n    updatedAt\n  }\n": types.StudioCourseRowFragmentDoc,
    "\n  query StudioCourses {\n    studioCourses {\n      id\n      ...StudioCourseRow\n    }\n  }\n": types.StudioCoursesDocument,
    "\n  fragment CourseEditorFields on Course {\n    id\n    slug\n    title\n    description\n    category\n    language\n    level\n    access\n    status\n    instructor {\n      id\n      name\n    }\n  }\n": types.CourseEditorFieldsFragmentDoc,
    "\n  query CourseEditor($id: ID!) {\n    studioCourse(id: $id) {\n      id\n      ...CourseEditorFields\n      ...CoursePublishingFields\n      ...CourseCoverFields\n    }\n  }\n": types.CourseEditorDocument,
    "\n  query Instructors {\n    instructors {\n      id\n      name\n    }\n  }\n": types.InstructorsDocument,
    "\n  mutation CreateCourse($input: CourseDetailsInput!) {\n    createCourse(input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n    }\n  }\n": types.CreateCourseDocument,
    "\n  mutation UpdateCourse($id: ID!, $input: CourseDetailsInput!) {\n    updateCourse(id: $id, input: $input) {\n      id\n      ...CourseEditorFields\n      ...StudioCourseRow\n      ...CoursePublishingFields\n    }\n  }\n": types.UpdateCourseDocument,
    "\n  mutation CreateInstructor($name: String!) {\n    createInstructor(name: $name) {\n      id\n      name\n    }\n  }\n": types.CreateInstructorDocument,
    "\n  fragment CoursePublishingFields on Course {\n    id\n    status\n    enrolmentCount\n    publishBlockers\n  }\n": types.CoursePublishingFieldsFragmentDoc,
    "\n  mutation SetCourseStatus($id: ID!, $status: CourseStatus!) {\n    setCourseStatus(id: $id, status: $status) {\n      id\n      ...CoursePublishingFields\n      ...StudioCourseRow\n    }\n  }\n": types.SetCourseStatusDocument,
    "\n  fragment CourseCoverFields on Course {\n    id\n    coverUrl\n  }\n": types.CourseCoverFieldsFragmentDoc,
    "\n  mutation CreateCoverUpload($courseId: ID!, $input: CoverUploadInput!) {\n    createCoverUpload(courseId: $courseId, input: $input) {\n      url\n      key\n      fields {\n        name\n        value\n      }\n    }\n  }\n": types.CreateCoverUploadDocument,
    "\n  mutation SetCourseCover($courseId: ID!, $key: String!) {\n    setCourseCover(courseId: $courseId, key: $key) {\n      id\n      ...CourseCoverFields\n      ...CoursePublishingFields\n    }\n  }\n": types.SetCourseCoverDocument,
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
export function graphql(source: "\n  query CourseEditor($id: ID!) {\n    studioCourse(id: $id) {\n      id\n      ...CourseEditorFields\n      ...CoursePublishingFields\n      ...CourseCoverFields\n    }\n  }\n"): (typeof documents)["\n  query CourseEditor($id: ID!) {\n    studioCourse(id: $id) {\n      id\n      ...CourseEditorFields\n      ...CoursePublishingFields\n      ...CourseCoverFields\n    }\n  }\n"];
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

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;