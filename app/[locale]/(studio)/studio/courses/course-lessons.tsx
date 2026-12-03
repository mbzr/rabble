'use client'

import { useMutation } from '@apollo/client/react'
import { DragDropProvider } from '@dnd-kit/react'
import { isSortable, useSortable } from '@dnd-kit/react/sortable'
import { ArrowDownIcon, ArrowUpIcon, GripVerticalIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { type FragmentType, useFragment } from '@/lib/graphql/generated/client'
import { cn } from '@/lib/utils'
import {
  CourseLessonsFieldsFragment,
  LessonRowFragment,
  ReorderLessonsMutation,
} from '@/app/[locale]/(studio)/studio/queries'

// the same ids, with one moved from one index to another
const moveId = (ids: string[], from: number, to: number) => {
  const next = [...ids]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

interface LessonRowProps {
  courseId: string
  lesson: FragmentType<typeof LessonRowFragment>
  index: number
  isLast: boolean
  saving: boolean
  onMove: (from: number, to: number) => void
}

const LessonRow = ({
  courseId,
  lesson: lessonRef,
  index,
  isLast,
  saving,
  onMove,
}: LessonRowProps) => {
  const lesson = useFragment(LessonRowFragment, lessonRef)
  const t = useTranslations('CourseLessons')
  const tStudio = useTranslations('Studio')
  const tCatalog = useTranslations('Catalog')
  const { ref, handleRef, isDragging } = useSortable({
    id: lesson.id,
    index,
    disabled: saving,
  })

  return (
    <li
      ref={ref}
      className={cn('flex items-center gap-3 p-3', isDragging && 'opacity-50')}
    >
      <Button
        ref={handleRef}
        variant="ghost"
        size="icon-sm"
        className="cursor-grab"
        aria-label={t('drag', { title: lesson.title })}
      >
        <GripVerticalIcon aria-hidden />
      </Button>
      <span className="text-muted-foreground w-6 text-sm tabular-nums">
        {index + 1}
      </span>
      <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
        <Link
          href={`/studio/courses/${courseId}/lessons/${lesson.id}`}
          className="flex-1 font-medium underline-offset-4 hover:underline"
          dir="auto"
        >
          {lesson.title}
        </Link>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Badge
            variant={lesson.status === 'PUBLISHED' ? 'default' : 'outline'}
          >
            {tStudio(`status.${lesson.status}`)}
          </Badge>
          <Badge variant="outline">
            {t(`video.${lesson.videoStatus ?? 'NONE'}`)}
          </Badge>
          {lesson.isFreePreview ? (
            <Badge variant="secondary">{t('freePreview')}</Badge>
          ) : null}
          {lesson.durationSeconds ? (
            <span className="text-muted-foreground">
              {tCatalog('minutes', {
                count: Math.ceil(lesson.durationSeconds / 60),
              })}
            </span>
          ) : null}
        </div>
      </div>
      {/* focusableWhenDisabled: the button you just pressed keeps focus at the top or bottom */}
      <div className="flex gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('moveUp', { title: lesson.title })}
          disabled={index === 0}
          focusableWhenDisabled
          onClick={() => onMove(index, index - 1)}
        >
          <ArrowUpIcon aria-hidden />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('moveDown', { title: lesson.title })}
          disabled={isLast}
          focusableWhenDisabled
          onClick={() => onMove(index, index + 1)}
        >
          <ArrowDownIcon aria-hidden />
        </Button>
      </div>
    </li>
  )
}

interface CourseLessonsProps {
  course: FragmentType<typeof CourseLessonsFieldsFragment>
}

export const CourseLessons = ({ course: courseRef }: CourseLessonsProps) => {
  const course = useFragment(CourseLessonsFieldsFragment, courseRef)
  const t = useTranslations('CourseLessons')
  const [reorderLessons, { loading: saving }] = useMutation(
    ReorderLessonsMutation,
  )
  // the order being saved, shown straight away instead of waiting for the server
  const [pendingOrder, setPendingOrder] = useState<string[] | null>(null)
  const [failed, setFailed] = useState(false)

  const lessons = pendingOrder
    ? course.lessons.toSorted(
        (a, b) => pendingOrder.indexOf(a.id) - pendingOrder.indexOf(b.id),
      )
    : course.lessons
  const ids = lessons.map((lesson) => lesson.id)

  const saveOrder = async (lessonIds: string[]) => {
    if (saving) return
    setPendingOrder(lessonIds)
    setFailed(false)
    try {
      await reorderLessons({ variables: { courseId: course.id, lessonIds } })
    } catch {
      setFailed(true)
    } finally {
      // the cache has the saved order now, or the old one if it failed
      setPendingOrder(null)
    }
  }

  return (
    <section
      aria-labelledby="lessons-heading"
      className="flex max-w-2xl flex-col gap-4 rounded-xl border p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="lessons-heading" className="text-xl font-semibold">
          {t('title')}
        </h2>
        <Link
          href={`/studio/courses/${course.id}/lessons/new`}
          className={buttonVariants({ size: 'sm' })}
        >
          {t('add')}
        </Link>
      </div>

      {failed ? (
        <Alert variant="destructive">
          <AlertDescription>{t('reorderFailed')}</AlertDescription>
        </Alert>
      ) : null}

      {lessons.length === 0 ? (
        <p className="text-muted-foreground text-sm">{t('empty')}</p>
      ) : (
        <DragDropProvider
          onDragEnd={(event) => {
            if (event.canceled) return
            const { source } = event.operation
            if (isSortable(source) && source.initialIndex !== source.index) {
              void saveOrder(moveId(ids, source.initialIndex, source.index))
            }
          }}
        >
          <ol className="divide-y rounded-lg border">
            {lessons.map((lesson, index) => (
              <LessonRow
                key={lesson.id}
                courseId={course.id}
                lesson={lesson}
                index={index}
                isLast={index === lessons.length - 1}
                saving={saving}
                onMove={(from, to) => saveOrder(moveId(ids, from, to))}
              />
            ))}
          </ol>
        </DragDropProvider>
      )}
    </section>
  )
}
