'use client'

import { useMutation } from '@apollo/client/react'
import { useTranslations } from 'next-intl'
import { type SubmitEvent, useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useRouter } from '@/i18n/navigation'
import { type FragmentType, useFragment } from '@/lib/graphql/generated/client'
import type { LessonDetailsInput } from '@/lib/graphql/generated/client/graphql'
import slugify from 'slugify'
import {
  type ErrorCode,
  toFieldErrors,
} from '@/app/[locale]/(studio)/studio/field-errors'
import {
  CourseEditorQuery,
  CreateLessonMutation,
  LessonEditorFieldsFragment,
  UpdateLessonMutation,
} from '@/app/[locale]/(studio)/studio/queries'

interface LessonFormProps {
  courseId: string
  // left out on the new lesson page
  lesson?: FragmentType<typeof LessonEditorFieldsFragment>
}

export const LessonForm = ({
  courseId,
  lesson: lessonRef,
}: LessonFormProps) => {
  const lesson = useFragment(LessonEditorFieldsFragment, lessonRef)
  const t = useTranslations('LessonForm')
  const tErrors = useTranslations('CourseForm.errors')
  const router = useRouter()

  const [title, setTitle] = useState(lesson?.title ?? '')
  const [slug, setSlug] = useState(lesson?.slug ?? '')
  // a new lesson's slug follows the title until you type your own
  const [slugTouched, setSlugTouched] = useState(lesson !== undefined)
  const [isFreePreview, setIsFreePreview] = useState(
    lesson?.isFreePreview ?? false,
  )
  const [fieldErrors, setFieldErrors] = useState<Record<string, ErrorCode>>({})
  const [saved, setSaved] = useState(false)

  // the course page lists its lessons, so it's refetched with the new one
  const [createLesson, created] = useMutation(CreateLessonMutation, {
    refetchQueries: [{ query: CourseEditorQuery, variables: { id: courseId } }],
  })
  const [updateLesson, updated] = useMutation(UpdateLessonMutation)
  const saving = created.loading || updated.loading
  const slugLocked = lesson !== undefined && lesson.status !== 'DRAFT'

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const input: LessonDetailsInput = {
      title,
      slug,
      description: String(form.get('description') ?? ''),
      isFreePreview,
    }
    setFieldErrors({})
    setSaved(false)

    try {
      if (lesson) {
        await updateLesson({ variables: { id: lesson.id, input } })
        setSaved(true)
      } else {
        const result = await createLesson({ variables: { courseId, input } })
        if (result.data) {
          router.push(
            `/studio/courses/${courseId}/lessons/${result.data.createLesson.id}`,
          )
        }
      }
    } catch (error) {
      setFieldErrors(toFieldErrors(error))
    }
  }

  const errorFor = (field: string) => {
    const code = fieldErrors[field]
    return code ? <FieldError>{tErrors(code)}</FieldError> : null
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-2xl flex-col gap-6"
      noValidate
    >
      {fieldErrors.form ? (
        <Alert variant="destructive">
          <AlertDescription>{tErrors('unexpected')}</AlertDescription>
        </Alert>
      ) : null}

      <Field data-invalid={Boolean(fieldErrors.title)}>
        <FieldLabel htmlFor="title">{t('title')}</FieldLabel>
        <Input
          id="title"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value)
            if (!slugTouched) setSlug(slugify(event.target.value))
          }}
          dir="auto"
          aria-invalid={Boolean(fieldErrors.title)}
          required
        />
        {errorFor('title')}
      </Field>

      <Field data-invalid={Boolean(fieldErrors.slug)}>
        <FieldLabel htmlFor="slug">{t('slug')}</FieldLabel>
        <Input
          id="slug"
          value={slug}
          onChange={(event) => {
            setSlug(event.target.value)
            setSlugTouched(true)
          }}
          disabled={slugLocked}
          dir="ltr"
          aria-invalid={Boolean(fieldErrors.slug)}
          required
        />
        <FieldDescription>
          {slugLocked ? t('slugLocked') : t('slugHint')}
        </FieldDescription>
        {errorFor('slug')}
      </Field>

      <Field data-invalid={Boolean(fieldErrors.description)}>
        <FieldLabel htmlFor="description">{t('description')}</FieldLabel>
        <Textarea
          id="description"
          name="description"
          defaultValue={lesson?.description ?? ''}
          rows={4}
          dir="auto"
          aria-invalid={Boolean(fieldErrors.description)}
        />
        {errorFor('description')}
      </Field>

      <Field orientation="horizontal">
        <Checkbox
          id="isFreePreview"
          checked={isFreePreview}
          onCheckedChange={(checked) => setIsFreePreview(checked)}
        />
        <FieldContent>
          <FieldLabel htmlFor="isFreePreview">{t('freePreview')}</FieldLabel>
          <FieldDescription>{t('freePreviewHint')}</FieldDescription>
        </FieldContent>
      </Field>

      <div className="flex items-center gap-4">
        <Button type="submit" disabled={saving} aria-busy={saving}>
          {saving ? t('saving') : lesson ? t('save') : t('create')}
        </Button>
        <p role="status" className="text-muted-foreground text-sm">
          {saved ? t('saved') : null}
        </p>
      </div>
    </form>
  )
}
