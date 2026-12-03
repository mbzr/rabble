'use client'

import { useMutation } from '@apollo/client/react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { type FragmentType, useFragment } from '@/lib/graphql/generated/client'
import {
  CourseCoverFieldsFragment,
  CreateCoverUploadMutation,
  SetCourseCoverMutation,
} from '@/app/[locale]/(studio)/studio/queries'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_BYTES = 5 * 1024 * 1024

interface CoverUploadProps {
  course: FragmentType<typeof CourseCoverFieldsFragment>
}

export const CoverUpload = ({ course: courseRef }: CoverUploadProps) => {
  const course = useFragment(CourseCoverFieldsFragment, courseRef)
  const t = useTranslations('CoverUpload')
  const [createUpload] = useMutation(CreateCoverUploadMutation)
  const [setCover] = useMutation(SetCourseCoverMutation)
  const [state, setState] = useState<
    'idle' | 'uploading' | 'invalid' | 'failed'
  >('idle')

  const upload = async (file: File) => {
    if (!ACCEPTED_TYPES.includes(file.type) || file.size > MAX_BYTES) {
      setState('invalid')
      return
    }
    setState('uploading')

    try {
      const { data } = await createUpload({
        variables: {
          courseId: course.id,
          input: { contentType: file.type, size: file.size },
        },
      })
      if (!data) throw new Error('No upload form')

      const body = new FormData()
      for (const { name, value } of data.createCoverUpload.fields)
        body.append(name, value)
      // S3 reads the fields first, so the file goes last
      body.append('file', file)
      const response = await fetch(data.createCoverUpload.url, {
        method: 'POST',
        body,
      })
      if (!response.ok) throw new Error(`S3 responded ${response.status}`)

      await setCover({
        variables: { courseId: course.id, key: data.createCoverUpload.key },
      })
      setState('idle')
    } catch {
      setState('failed')
    }
  }

  return (
    <section
      aria-labelledby="cover-heading"
      className="flex max-w-2xl flex-col gap-4 rounded-xl border p-6"
    >
      <h2 id="cover-heading" className="text-xl font-semibold">
        {t('title')}
      </h2>
      {course.coverUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- a signed imgix URL, already sized and signed
        <img
          src={course.coverUrl}
          alt=""
          width={1280}
          height={720}
          className="aspect-video w-full rounded-lg object-cover"
        />
      ) : (
        <div className="bg-muted aspect-video w-full rounded-lg" />
      )}
      <Field>
        <FieldLabel htmlFor="cover">
          {course.coverUrl ? t('replace') : t('choose')}
        </FieldLabel>
        <Input
          id="cover"
          type="file"
          accept={ACCEPTED_TYPES.join(',')}
          disabled={state === 'uploading'}
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) void upload(file)
            event.target.value = ''
          }}
        />
        <FieldDescription>{t('hint')}</FieldDescription>
      </Field>
      <p role="status" className="text-muted-foreground text-sm">
        {state === 'uploading' ? t('uploading') : null}
      </p>
      {state === 'invalid' || state === 'failed' ? (
        <Alert variant="destructive">
          <AlertDescription>{t(state)}</AlertDescription>
        </Alert>
      ) : null}
    </section>
  )
}
