import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'
import { Link } from '@/i18n/navigation'
import { getStudioUser } from '@/app/[locale]/(studio)/studio/get-studio-user'
import { LessonForm } from '../lesson-form'

type NewLessonPageProps =
  PageProps<'/[locale]/studio/courses/[courseId]/lessons/new'>

const NewLesson = async ({ params }: Pick<NewLessonPageProps, 'params'>) => {
  const { courseId } = await params
  const [, t] = await Promise.all([
    getStudioUser(`/studio/courses/${courseId}/lessons/new`),
    getTranslations('LessonForm'),
  ])

  return (
    <div className="flex flex-col gap-8">
      <Link
        href={`/studio/courses/${courseId}`}
        className="text-muted-foreground text-sm underline-offset-4 hover:underline"
      >
        {t('backToCourse')}
      </Link>
      <h1 className="text-3xl font-semibold">{t('newTitle')}</h1>
      <LessonForm courseId={courseId} />
    </div>
  )
}

const NewLessonPage = ({ params }: NewLessonPageProps) => (
  <Suspense fallback={null}>
    <NewLesson params={params} />
  </Suspense>
)

export default NewLessonPage
