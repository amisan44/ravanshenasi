import { notFound } from 'next/navigation'
import prisma from '@/lib/prisma'
import QuestionnairePageClient from '@/components/questionnaires/QuestionnairePageClient'

export default async function QuestionnairePage({ params }) {
  const id = parseInt(params.id, 10)
  if (isNaN(id)) return notFound()

  const questionnaire = await prisma.questionnaire.findUnique({
    where: { id },
    include: {
      questions: {
        orderBy: { order: 'asc' },
        include: {
          answerOptions: { orderBy: { order: 'asc' } }
        }
      }
    }
  })
  if (!questionnaire) return notFound()

  // مدل داده‌ای که به کامپوننت کلاینت می‌فرستیم
  const data = {
    id: questionnaire.id,
    title: questionnaire.title,
    description: questionnaire.description,
    questions: questionnaire.questions.map((q) => ({
      id: q.id,
      text: q.text,
      inputType: q.inputType,
      required: q.required,
      answerOptions: q.answerOptions.map((o) => ({
        id: o.id,
        text: o.text,
      })),
    })),
  }

  return <QuestionnairePageClient questionnaire={data} />
}
