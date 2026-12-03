'use client'

import { useMutation } from '@apollo/client/react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useRouter } from '@/i18n/navigation'
import { type FragmentType, useFragment } from '@/lib/graphql/generated/client'
import type { LessonStatus } from '@/lib/graphql/generated/client/graphql'
import {
  CourseEditorQuery,
  DeleteLessonMutation,
  LessonPublishingFieldsFragment,
  SetLessonStatusMutation,
} from '@/app/[locale]/(studio)/studio/queries'

interface LessonPublishingProps {
  courseId: string
  lesson: FragmentType<typeof LessonPublishingFieldsFragment>
}

export const LessonPublishing = ({
  courseId,
  lesson: lessonRef,
}: LessonPublishingProps) => {
  const lesson = useFragment(LessonPublishingFieldsFragment, lessonRef)
  const t = useTranslations('LessonPublishing')
  const tStudio = useTranslations('Studio')
  const tLessons = useTranslations('CourseLessons')
  const router = useRouter()

  // the course's lesson list and checklist change with these
  const refetchCourse = [
    { query: CourseEditorQuery, variables: { id: courseId } },
  ]
  const [setStatus, statusChange] = useMutation(SetLessonStatusMutation, {
    refetchQueries: refetchCourse,
  })
  const [deleteLesson, deletion] = useMutation(DeleteLessonMutation, {
    refetchQueries: refetchCourse,
    // the course page shouldn't show the deleted lesson, even for a moment
    awaitRefetchQueries: true,
  })
  const [failed, setFailed] = useState(false)
  const busy = statusChange.loading || deletion.loading
  const videoReady = lesson.videoStatus === 'READY'

  const changeStatus = async (status: LessonStatus) => {
    setFailed(false)
    try {
      await setStatus({ variables: { id: lesson.id, status } })
    } catch {
      setFailed(true)
    }
  }

  const handleDelete = async () => {
    setFailed(false)
    try {
      await deleteLesson({ variables: { id: lesson.id } })
      router.push(`/studio/courses/${courseId}`)
    } catch {
      setFailed(true)
    }
  }

  return (
    <section
      aria-labelledby="lesson-publishing-heading"
      className="flex max-w-2xl flex-col gap-4 rounded-xl border p-6"
    >
      <div className="flex items-center gap-3">
        <h2 id="lesson-publishing-heading" className="text-xl font-semibold">
          {t('title')}
        </h2>
        <Badge variant={lesson.status === 'PUBLISHED' ? 'default' : 'outline'}>
          {tStudio(`status.${lesson.status}`)}
        </Badge>
      </div>

      <p className="text-sm">
        {t('video', {
          status: tLessons(`video.${lesson.videoStatus ?? 'NONE'}`),
        })}
      </p>
      {lesson.status !== 'PUBLISHED' && !videoReady ? (
        <p className="text-muted-foreground text-sm">{t('needsVideo')}</p>
      ) : null}
      {lesson.hasLearners ? (
        <p className="text-muted-foreground text-sm">{t('hasLearners')}</p>
      ) : null}

      {failed ? (
        <Alert variant="destructive">
          <AlertDescription>{t('failed')}</AlertDescription>
        </Alert>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {lesson.status !== 'PUBLISHED' ? (
          <Button
            onClick={() => changeStatus('PUBLISHED')}
            disabled={busy || !videoReady}
          >
            {t('publish')}
          </Button>
        ) : null}
        {lesson.status !== 'DRAFT' && !lesson.hasLearners ? (
          <Button
            variant="outline"
            onClick={() => changeStatus('DRAFT')}
            disabled={busy}
          >
            {t('unpublish')}
          </Button>
        ) : null}
        {lesson.status !== 'ARCHIVED' ? (
          <Button
            variant="outline"
            onClick={() => changeStatus('ARCHIVED')}
            disabled={busy}
          >
            {t('archive')}
          </Button>
        ) : null}
        {lesson.status === 'DRAFT' && !lesson.hasLearners ? (
          <AlertDialog>
            <AlertDialogTrigger
              render={<Button variant="destructive" disabled={busy} />}
            >
              {t('delete')}
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t('deleteTitle')}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t('deleteBody')}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={busy}
                >
                  {t('delete')}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : null}
      </div>
    </section>
  )
}
