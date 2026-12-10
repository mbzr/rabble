'use client'

import { skipToken, useMutation, useQuery } from '@apollo/client/react'
import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { type FragmentType, useFragment } from '@/lib/graphql/generated/client'
import {
  CreateVideoUploadMutation,
  LessonVideoFieldsFragment,
  LessonVideoStatusQuery,
} from '@/app/[locale]/(studio)/studio/queries'

// a browser-only web component, so it loads in the browser, like the lesson player
const MuxUploader = dynamic(() => import('@mux/mux-uploader-react'), {
  ssr: false,
  loading: () => <Skeleton className="h-40 w-full" />,
})

// how often to ask whether Mux has finished, while it's working
const POLL_MS = 3000

interface LessonVideoProps {
  lesson: FragmentType<typeof LessonVideoFieldsFragment>
}

export const LessonVideo = ({ lesson: lessonRef }: LessonVideoProps) => {
  const lesson = useFragment(LessonVideoFieldsFragment, lessonRef)
  const t = useTranslations('LessonVideo')
  const tLessons = useTranslations('CourseLessons')
  const tCatalog = useTranslations('Catalog')
  const [createUpload] = useMutation(CreateVideoUploadMutation)
  const [uploaded, setUploaded] = useState(false)
  const [failed, setFailed] = useState(false)

  // Mux reports back by webhook, so keep checking until the video is ready or has failed
  const waitingForMux =
    lesson.videoStatus === 'PROCESSING' ||
    (uploaded && lesson.videoStatus === 'WAITING_FOR_UPLOAD')
  useQuery(
    LessonVideoStatusQuery,
    waitingForMux
      ? {
          variables: { id: lesson.id },
          pollInterval: POLL_MS,
          fetchPolicy: 'network-only',
        }
      : skipToken,
  )

  // the uploader asks for a fresh upload URL each time a file is chosen
  const getUploadUrl = async () => {
    setFailed(false)
    setUploaded(false)
    try {
      const { data } = await createUpload({
        variables: { lessonId: lesson.id },
      })
      if (!data) throw new Error('No upload url')
      return data.createVideoUpload.url
    } catch (error) {
      setFailed(true)
      throw error
    }
  }

  return (
    <section
      aria-labelledby="video-heading"
      className="flex max-w-2xl flex-col gap-4 rounded-xl border p-6"
    >
      <h2 id="video-heading" className="text-xl font-semibold">
        {t('title')}
      </h2>

      <p role="status" className="text-sm">
        {tLessons(`video.${lesson.videoStatus ?? 'NONE'}`)}
        {lesson.videoStatus === 'READY' && lesson.durationSeconds
          ? ` · ${tCatalog('minutes', {
              count: Math.ceil(lesson.durationSeconds / 60),
            })}`
          : null}
      </p>
      {waitingForMux ? (
        <p className="text-muted-foreground text-sm">{t('processing')}</p>
      ) : null}

      {lesson.videoStatus === 'ERRORED' ? (
        <Alert variant="destructive">
          <AlertDescription>{t('errored')}</AlertDescription>
        </Alert>
      ) : null}
      {failed ? (
        <Alert variant="destructive">
          <AlertDescription>{t('failed')}</AlertDescription>
        </Alert>
      ) : null}

      {lesson.status === 'DRAFT' ? (
        <MuxUploader
          endpoint={getUploadUrl}
          onSuccess={() => setUploaded(true)}
          onUploadError={() => setFailed(true)}
        />
      ) : (
        <p className="text-muted-foreground text-sm">{t('draftOnly')}</p>
      )}
    </section>
  )
}
