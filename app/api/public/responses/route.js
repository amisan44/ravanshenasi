// app/api/public/responses/route.js
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(req) {
  try {
    // دریافت payload شامل userId از کلاینت
    const { questionnaireSlug, userId, answers } = await req.json()

    // یافتن پرسشنامه
    const questionnaire = await prisma.questionnaire.findUnique({
      where: { slug: questionnaireSlug }
    })
    if (!questionnaire) {
      return NextResponse.json({ error: 'Questionnaire not found' }, { status: 404 })
    }

    // بارگزاری گزینه‌های پاسخ
    const questionIds = [...new Set(answers.map(a => a.questionId))]
    const options = await prisma.answerOption.findMany({
      where: { questionId: { in: questionIds } }
    })
    const optionMap = new Map()
    options.forEach(opt => {
      const key = `${opt.questionId}::${opt.value}`
      optionMap.set(key, opt.id)
    })

    // آماده‌سازی پاسخ‌ها
    const answerCreates = []
    answers.forEach(a => {
      const { questionId, value } = a
      if (Array.isArray(value)) {
        value.forEach(v => {
          const optId = optionMap.get(`${questionId}::${v}`) || null
          answerCreates.push({ questionId, optionId: optId, text: null })
        })
      } else {
        const optId = optionMap.get(`${questionId}::${value}`)
        if (optId) {
          answerCreates.push({ questionId, optionId: optId, text: null })
        } else {
          answerCreates.push({ questionId, optionId: null, text: String(value) })
        }
      }
    })

    // ایجاد Response با userId از کلاینت
    const response = await prisma.response.create({
      data: {
        questionnaireId: questionnaire.id,
        userId: userId || null,
        answers: { create: answerCreates }
      }
    })

    return NextResponse.json({ data: { id: response.id } }, { status: 201 })
  } catch (error) {
    console.error('POST /api/public/responses error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
