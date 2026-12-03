import type { CodegenConfig } from '@graphql-codegen/cli'
import { addTypenameSelectionDocumentTransform } from '@graphql-codegen/client-preset'

const config: CodegenConfig = {
  schema: './lib/graphql/type-defs.ts',
  documents: ['app/**/*.{ts,tsx}', 'components/**/*.{ts,tsx}'],
  ignoreNoDocuments: true,
  generates: {
    // Server: resolver types, with Course mapped to what the service returns
    './lib/graphql/generated/resolvers.ts': {
      plugins: ['typescript', 'typescript-resolvers'],
      config: {
        useTypeImports: true,
        enumsAsTypes: true,
        mappers: {
          Course: '@/lib/server/courses#StudioCourse',
          Lesson: '@/lib/server/lessons#StudioLesson',
        },
        enumValues: {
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
          PublishBlocker: {
            DESCRIPTION: 'description',
            COVER: 'cover',
            LESSONS: 'lessons',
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
        },
      },
    },
    // Client: typed documents, fragment masking and the persisted manifest
    './lib/graphql/generated/client/': {
      preset: 'client',
      presetConfig: {
        persistedDocuments: true,
      },
      // addTypenameSelectionDocumentTransform adds __typename to all selections
      // so the manifest matches what Apollo expects
      documentTransforms: [addTypenameSelectionDocumentTransform],
      config: { useTypeImports: true, enumsAsTypes: true },
    },
  },
}

export default config
