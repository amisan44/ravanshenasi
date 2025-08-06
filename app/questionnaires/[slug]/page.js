// File: app/questionnaires/[slug]/page.js (Server Component)
import QuestionnairePageClient from './page.client'
import { notFound } from 'next/navigation'
import prisma from '@/lib/prisma'

export default async function QuestionnairePage({ params }) {
  const { slug } = params
  // Fetch questionnaire with related questions and options via Prisma
  const q = await prisma.questionnaire.findUnique({
    where: { slug },
    include: {
      questions: {
        include: { answerOptions: true }
      }
    }
  })

  if (!q) {
    notFound()
  }

  // Map to shape expected by the client component
  const questionnaire = {
    id: q.id,
    slug: q.slug,
    title: q.title,
    description: q.description,
    questions: q.questions.map((qq) => ({
      id: qq.id,
      text: qq.text,
      required: qq.required,
      inputType: qq.inputType,
      answerOptions: qq.answerOptions.map((o) => ({ id: o.id, text: o.text }))
    }))
  }

  return <QuestionnairePageClient questionnaire={questionnaire} />
}

