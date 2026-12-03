'use client'

import { CombinedGraphQLErrors } from '@apollo/client'
import { useMutation } from '@apollo/client/react'
import { CircleCheckIcon, CircleIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { type FragmentType, useFragment } from '@/lib/graphql/generated/client'
import type { CourseStatus } from '@/lib/graphql/generated/client/graphql'
import {
  CoursePublishingFieldsFragment,
  SetCourseStatusMutation,
} from '@/app/[locale]/(studio)/studio/queries'

const BLOCKERS = ['DESCRIPTION', 'COVER', 'LESSONS'] as const

interface CoursePublishingProps {
  course: FragmentType<typeof CoursePublishingFieldsFragment>
}

export const CoursePublishing = ({
  course: courseRef,
}: CoursePublishingProps) => {
  const course = useFragment(CoursePublishingFieldsFragment, courseRef)
  const t = useTranslations('CoursePublishing')
  const tStudio = useTranslations('Studio')
  const [setStatus, { loading }] = useMutation(SetCourseStatusMutation)
  const [failed, setFailed] = useState(false)

  const changeStatus = async (status: CourseStatus) => {
    setFailed(false)
    try {
      await setStatus({ variables: { id: course.id, status } })
    } catch (error) {
      // The checklist already shows what's missing; this covers anything else
      setFailed(!CombinedGraphQLErrors.is(error) || status !== 'PUBLISHED')
    }
  }

  return (
    <section
      aria-labelledby="publishing-heading"
      className="flex max-w-2xl flex-col gap-4 rounded-xl border p-6"
    >
      <div className="flex items-center gap-3">
        <h2 id="publishing-heading" className="text-xl font-semibold">
          {t('title')}
        </h2>
        <Badge variant={course.status === 'PUBLISHED' ? 'default' : 'outline'}>
          {tStudio(`status.${course.status}`)}
        </Badge>
      </div>

      {course.status !== 'PUBLISHED' ? (
        <ul className="flex flex-col gap-2 text-sm">
          {BLOCKERS.map((blocker) => {
            const done = !course.publishBlockers.includes(blocker)
            return (
              <li key={blocker} className="flex items-center gap-2">
                {done ? (
                  <CircleCheckIcon
                    className="text-primary size-4"
                    aria-hidden
                  />
                ) : (
                  <CircleIcon
                    className="text-muted-foreground size-4"
                    aria-hidden
                  />
                )}
                <span>
                  {t(`checklist.${blocker}`)}
                  <span className="sr-only">
                    , {done ? t('done') : t('todo')}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      ) : null}

      {failed ? (
        <Alert variant="destructive">
          <AlertDescription>
            {course.enrolmentCount > 0 ? t('hasLearners') : t('failed')}
          </AlertDescription>
        </Alert>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {course.status !== 'PUBLISHED' ? (
          <Button
            onClick={() => changeStatus('PUBLISHED')}
            disabled={loading || course.publishBlockers.length > 0}
          >
            {t('publish')}
          </Button>
        ) : null}
        {course.status === 'PUBLISHED' && course.enrolmentCount === 0 ? (
          <Button
            variant="outline"
            onClick={() => changeStatus('DRAFT')}
            disabled={loading}
          >
            {t('unpublish')}
          </Button>
        ) : null}
        {course.status !== 'ARCHIVED' ? (
          <Button
            variant="outline"
            onClick={() => changeStatus('ARCHIVED')}
            disabled={loading}
          >
            {t('archive')}
          </Button>
        ) : null}
      </div>
    </section>
  )
}
