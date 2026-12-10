'use client'

import { useQuery } from '@apollo/client/react'
import { useTranslations } from 'next-intl'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { LessonEditorQuery } from '@/app/[locale]/(studio)/studio/queries'
import { LessonForm } from './lesson-form'
import { LessonPublishing } from './lesson-publishing'
import { LessonVideo } from './lesson-video'

interface LessonEditorProps {
  lessonId: string
}

export const LessonEditor = ({ lessonId }: LessonEditorProps) => {
  const t = useTranslations('LessonForm')
  const { data, loading, error } = useQuery(LessonEditorQuery, {
    variables: { id: lessonId },
    ssr: false,
  })

  if (loading) return <Skeleton className="h-96 w-full max-w-2xl" />

  if (error || !data) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{t('loadError')}</AlertDescription>
      </Alert>
    )
  }

  // the lesson's own course, not the one in the address, in case they don't match
  const { courseId } = data.studioLesson

  return (
    <div className="flex flex-col gap-8">
      <LessonForm courseId={courseId} lesson={data.studioLesson} />
      <LessonVideo lesson={data.studioLesson} />
      <LessonPublishing courseId={courseId} lesson={data.studioLesson} />
    </div>
  )
}
