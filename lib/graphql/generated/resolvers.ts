import type { GraphQLResolveInfo } from 'graphql';
import type { StudioCourse } from '@/lib/server/courses';
import type { StudioLesson } from '@/lib/server/lessons';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Course = {
  __typename?: 'Course';
  access: CourseAccess;
  category: CourseCategory;
  /** A signed imgix URL, 1280 wide */
  coverUrl?: Maybe<Scalars['String']['output']>;
  description: Scalars['String']['output'];
  enrolmentCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  instructor: Instructor;
  language: CourseLanguage;
  lessonCount: Scalars['Int']['output'];
  lessons: Array<Lesson>;
  level: CourseLevel;
  /** What the course still needs before it can be published. Empty means it's ready */
  publishBlockers: Array<PublishBlocker>;
  slug: Scalars['String']['output'];
  status: CourseStatus;
  title: Scalars['String']['output'];
  updatedAt: Scalars['String']['output'];
};

export type CourseAccess =
  | 'free'
  | 'premium';

export type CourseCategory =
  | 'business'
  | 'design'
  | 'development'
  | 'marketing'
  | 'personal-development'
  | 'photo-video';

export type CourseDetailsInput = {
  access: CourseAccess;
  category: CourseCategory;
  description: Scalars['String']['input'];
  /** Admins only. Instructors are credited to themselves */
  instructorId?: InputMaybe<Scalars['ID']['input']>;
  language: CourseLanguage;
  level: CourseLevel;
  slug: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type CourseLanguage =
  | 'ar'
  | 'en';

export type CourseLevel =
  | 'advanced'
  | 'beginner'
  | 'intermediate';

export type CourseStatus =
  | 'archived'
  | 'draft'
  | 'published';

/** A one-time form to send a file straight to S3 */
export type CoverUpload = {
  __typename?: 'CoverUpload';
  fields: Array<UploadField>;
  key: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type CoverUploadInput = {
  contentType: Scalars['String']['input'];
  size: Scalars['Int']['input'];
};

export type Instructor = {
  __typename?: 'Instructor';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Lesson = {
  __typename?: 'Lesson';
  courseId: Scalars['ID']['output'];
  description: Scalars['String']['output'];
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  /** Learners have progress on it, so it can't be deleted or moved back to draft */
  hasLearners: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  isFreePreview: Scalars['Boolean']['output'];
  position: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
  status: LessonStatus;
  title: Scalars['String']['output'];
  /** Null until a video is uploaded */
  videoStatus?: Maybe<VideoStatus>;
};

export type LessonDetailsInput = {
  description: Scalars['String']['input'];
  isFreePreview: Scalars['Boolean']['input'];
  slug: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type LessonStatus =
  | 'archived'
  | 'draft'
  | 'published';

export type Mutation = {
  __typename?: 'Mutation';
  /** Creates a draft course */
  createCourse: Course;
  createCoverUpload: CoverUpload;
  /** An instructor without an account. Admins only */
  createInstructor: Instructor;
  createLesson: Lesson;
  createVideoUpload: VideoUpload;
  /** Returns the deleted lesson's id */
  deleteLesson: Scalars['ID']['output'];
  /** Every lesson of the course, in the new order */
  reorderLessons: Course;
  /** Saves an uploaded cover on the course */
  setCourseCover: Course;
  /** Publish, archive, or move back to draft */
  setCourseStatus: Course;
  setLessonStatus: Lesson;
  updateCourse: Course;
  updateLesson: Lesson;
};


export type MutationCreateCourseArgs = {
  input: CourseDetailsInput;
};


export type MutationCreateCoverUploadArgs = {
  courseId: Scalars['ID']['input'];
  input: CoverUploadInput;
};


export type MutationCreateInstructorArgs = {
  name: Scalars['String']['input'];
};


export type MutationCreateLessonArgs = {
  courseId: Scalars['ID']['input'];
  input: LessonDetailsInput;
};


export type MutationCreateVideoUploadArgs = {
  lessonId: Scalars['ID']['input'];
};


export type MutationDeleteLessonArgs = {
  id: Scalars['ID']['input'];
};


export type MutationReorderLessonsArgs = {
  courseId: Scalars['ID']['input'];
  lessonIds: Array<Scalars['ID']['input']>;
};


export type MutationSetCourseCoverArgs = {
  courseId: Scalars['ID']['input'];
  key: Scalars['String']['input'];
};


export type MutationSetCourseStatusArgs = {
  id: Scalars['ID']['input'];
  status: CourseStatus;
};


export type MutationSetLessonStatusArgs = {
  id: Scalars['ID']['input'];
  status: LessonStatus;
};


export type MutationUpdateCourseArgs = {
  id: Scalars['ID']['input'];
  input: CourseDetailsInput;
};


export type MutationUpdateLessonArgs = {
  id: Scalars['ID']['input'];
  input: LessonDetailsInput;
};

export type PublishBlocker =
  | 'cover'
  | 'description'
  | 'lessons';

export type Query = {
  __typename?: 'Query';
  /** Everyone you can credit on a course. Admins only */
  instructors: Array<Instructor>;
  /** One course you can edit */
  studioCourse: Course;
  /** Courses you can edit: your own, or every course for an admin */
  studioCourses: Array<Course>;
  studioLesson: Lesson;
};


export type QueryStudioCourseArgs = {
  id: Scalars['ID']['input'];
};


export type QueryStudioLessonArgs = {
  id: Scalars['ID']['input'];
};

export type UploadField = {
  __typename?: 'UploadField';
  name: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type VideoStatus =
  | 'errored'
  | 'processing'
  | 'ready'
  | 'waiting_for_upload';

export type VideoUpload = {
  __typename?: 'VideoUpload';
  /** The lesson, now waiting for the new file */
  lesson: Lesson;
  /** Where the browser sends the file. Mux tells us by webhook when it's ready */
  url: Scalars['String']['output'];
};



export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;





/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Course: ResolverTypeWrapper<StudioCourse>;
  CourseAccess: CourseAccess;
  CourseCategory: CourseCategory;
  CourseDetailsInput: CourseDetailsInput;
  CourseLanguage: CourseLanguage;
  CourseLevel: CourseLevel;
  CourseStatus: CourseStatus;
  CoverUpload: ResolverTypeWrapper<CoverUpload>;
  CoverUploadInput: CoverUploadInput;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Instructor: ResolverTypeWrapper<Instructor>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  Lesson: ResolverTypeWrapper<StudioLesson>;
  LessonDetailsInput: LessonDetailsInput;
  LessonStatus: LessonStatus;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PublishBlocker: PublishBlocker;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  UploadField: ResolverTypeWrapper<UploadField>;
  VideoStatus: VideoStatus;
  VideoUpload: ResolverTypeWrapper<Omit<VideoUpload, 'lesson'> & { lesson: ResolversTypes['Lesson'] }>;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  Boolean: Scalars['Boolean']['output'];
  Course: StudioCourse;
  CourseDetailsInput: CourseDetailsInput;
  CoverUpload: CoverUpload;
  CoverUploadInput: CoverUploadInput;
  ID: Scalars['ID']['output'];
  Instructor: Instructor;
  Int: Scalars['Int']['output'];
  Lesson: StudioLesson;
  LessonDetailsInput: LessonDetailsInput;
  Mutation: Record<PropertyKey, never>;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  UploadField: UploadField;
  VideoUpload: Omit<VideoUpload, 'lesson'> & { lesson: ResolversParentTypes['Lesson'] };
};

export type CourseResolvers<ContextType = any, ParentType extends ResolversParentTypes['Course'] = ResolversParentTypes['Course']> = {
  access?: Resolver<ResolversTypes['CourseAccess'], ParentType, ContextType>;
  category?: Resolver<ResolversTypes['CourseCategory'], ParentType, ContextType>;
  coverUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  enrolmentCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  instructor?: Resolver<ResolversTypes['Instructor'], ParentType, ContextType>;
  language?: Resolver<ResolversTypes['CourseLanguage'], ParentType, ContextType>;
  lessonCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  lessons?: Resolver<Array<ResolversTypes['Lesson']>, ParentType, ContextType>;
  level?: Resolver<ResolversTypes['CourseLevel'], ParentType, ContextType>;
  publishBlockers?: Resolver<Array<ResolversTypes['PublishBlocker']>, ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['CourseStatus'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  updatedAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type CourseAccessResolvers = { FREE: 'free', PREMIUM: 'premium' };

export type CourseCategoryResolvers = { BUSINESS: 'business', DESIGN: 'design', DEVELOPMENT: 'development', MARKETING: 'marketing', PERSONAL_DEVELOPMENT: 'personal-development', PHOTO_VIDEO: 'photo-video' };

export type CourseLanguageResolvers = { AR: 'ar', EN: 'en' };

export type CourseLevelResolvers = { ADVANCED: 'advanced', BEGINNER: 'beginner', INTERMEDIATE: 'intermediate' };

export type CourseStatusResolvers = { ARCHIVED: 'archived', DRAFT: 'draft', PUBLISHED: 'published' };

export type CoverUploadResolvers<ContextType = any, ParentType extends ResolversParentTypes['CoverUpload'] = ResolversParentTypes['CoverUpload']> = {
  fields?: Resolver<Array<ResolversTypes['UploadField']>, ParentType, ContextType>;
  key?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  url?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type InstructorResolvers<ContextType = any, ParentType extends ResolversParentTypes['Instructor'] = ResolversParentTypes['Instructor']> = {
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type LessonResolvers<ContextType = any, ParentType extends ResolversParentTypes['Lesson'] = ResolversParentTypes['Lesson']> = {
  courseId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  description?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  durationSeconds?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  hasLearners?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  isFreePreview?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  position?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  slug?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  status?: Resolver<ResolversTypes['LessonStatus'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  videoStatus?: Resolver<Maybe<ResolversTypes['VideoStatus']>, ParentType, ContextType>;
};

export type LessonStatusResolvers = { ARCHIVED: 'archived', DRAFT: 'draft', PUBLISHED: 'published' };

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  createCourse?: Resolver<ResolversTypes['Course'], ParentType, ContextType, RequireFields<MutationCreateCourseArgs, 'input'>>;
  createCoverUpload?: Resolver<ResolversTypes['CoverUpload'], ParentType, ContextType, RequireFields<MutationCreateCoverUploadArgs, 'courseId' | 'input'>>;
  createInstructor?: Resolver<ResolversTypes['Instructor'], ParentType, ContextType, RequireFields<MutationCreateInstructorArgs, 'name'>>;
  createLesson?: Resolver<ResolversTypes['Lesson'], ParentType, ContextType, RequireFields<MutationCreateLessonArgs, 'courseId' | 'input'>>;
  createVideoUpload?: Resolver<ResolversTypes['VideoUpload'], ParentType, ContextType, RequireFields<MutationCreateVideoUploadArgs, 'lessonId'>>;
  deleteLesson?: Resolver<ResolversTypes['ID'], ParentType, ContextType, RequireFields<MutationDeleteLessonArgs, 'id'>>;
  reorderLessons?: Resolver<ResolversTypes['Course'], ParentType, ContextType, RequireFields<MutationReorderLessonsArgs, 'courseId' | 'lessonIds'>>;
  setCourseCover?: Resolver<ResolversTypes['Course'], ParentType, ContextType, RequireFields<MutationSetCourseCoverArgs, 'courseId' | 'key'>>;
  setCourseStatus?: Resolver<ResolversTypes['Course'], ParentType, ContextType, RequireFields<MutationSetCourseStatusArgs, 'id' | 'status'>>;
  setLessonStatus?: Resolver<ResolversTypes['Lesson'], ParentType, ContextType, RequireFields<MutationSetLessonStatusArgs, 'id' | 'status'>>;
  updateCourse?: Resolver<ResolversTypes['Course'], ParentType, ContextType, RequireFields<MutationUpdateCourseArgs, 'id' | 'input'>>;
  updateLesson?: Resolver<ResolversTypes['Lesson'], ParentType, ContextType, RequireFields<MutationUpdateLessonArgs, 'id' | 'input'>>;
};

export type PublishBlockerResolvers = { COVER: 'cover', DESCRIPTION: 'description', LESSONS: 'lessons' };

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  instructors?: Resolver<Array<ResolversTypes['Instructor']>, ParentType, ContextType>;
  studioCourse?: Resolver<ResolversTypes['Course'], ParentType, ContextType, RequireFields<QueryStudioCourseArgs, 'id'>>;
  studioCourses?: Resolver<Array<ResolversTypes['Course']>, ParentType, ContextType>;
  studioLesson?: Resolver<ResolversTypes['Lesson'], ParentType, ContextType, RequireFields<QueryStudioLessonArgs, 'id'>>;
};

export type UploadFieldResolvers<ContextType = any, ParentType extends ResolversParentTypes['UploadField'] = ResolversParentTypes['UploadField']> = {
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  value?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type VideoStatusResolvers = { ERRORED: 'errored', PROCESSING: 'processing', READY: 'ready', WAITING_FOR_UPLOAD: 'waiting_for_upload' };

export type VideoUploadResolvers<ContextType = any, ParentType extends ResolversParentTypes['VideoUpload'] = ResolversParentTypes['VideoUpload']> = {
  lesson?: Resolver<ResolversTypes['Lesson'], ParentType, ContextType>;
  url?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type Resolvers<ContextType = any> = {
  Course?: CourseResolvers<ContextType>;
  CourseAccess?: CourseAccessResolvers;
  CourseCategory?: CourseCategoryResolvers;
  CourseLanguage?: CourseLanguageResolvers;
  CourseLevel?: CourseLevelResolvers;
  CourseStatus?: CourseStatusResolvers;
  CoverUpload?: CoverUploadResolvers<ContextType>;
  Instructor?: InstructorResolvers<ContextType>;
  Lesson?: LessonResolvers<ContextType>;
  LessonStatus?: LessonStatusResolvers;
  Mutation?: MutationResolvers<ContextType>;
  PublishBlocker?: PublishBlockerResolvers;
  Query?: QueryResolvers<ContextType>;
  UploadField?: UploadFieldResolvers<ContextType>;
  VideoStatus?: VideoStatusResolvers;
  VideoUpload?: VideoUploadResolvers<ContextType>;
};

