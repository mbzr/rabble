import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'
import { Link } from '@/i18n/navigation'
import { getStudioUser } from '@/app/[locale]/(studio)/studio/get-studio-user'
import { LessonEditor } from '../lesson-editor'

type EditLessonPageProps =
  PageProps<'/[locale]/studio/courses/[courseId]/lessons/[lessonId]'>

const EditLesson = async ({ params }: Pick<EditLessonPageProps, 'params'>) => {
  const { courseId, lessonId } = await params
  const [, t] = await Promise.all([
    getStudioUser(`/studio/courses/${courseId}/lessons/${lessonId}`),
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
      <h1 className="text-3xl font-semibold">{t('editTitle')}</h1>
      <LessonEditor lessonId={lessonId} />
    </div>
  )
}

const EditLessonPage = ({ params }: EditLessonPageProps) => (
  <Suspense fallback={null}>
    <EditLesson params={params} />
  </Suspense>
)

export default EditLessonPage
