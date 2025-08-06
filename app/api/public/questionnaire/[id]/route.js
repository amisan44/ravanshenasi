// app/api/public/questionnaire/[id]/route.js
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export async function GET(req, { params }) {
  const id = Number(params.id)
  const questionnaire = await prisma.questionnaire.findUnique({
    where: { id },
    include: {
      questions: {
        include: { answerOptions: true }
      }
    }
  })
  if (!questionnaire) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  // برای frontend گزینه‌ها را به کلید `options` مپ می‌کنیم
  const data = {
    id: questionnaire.id,
    title: questionnaire.title,
    questions: questionnaire.questions.map(q => ({
      id: q.id,
      text: q.text,
      options: q.answerOptions.map(o => ({ id: o.id, text: o.text }))
    }))
  }
  return NextResponse.json({ data })
}
