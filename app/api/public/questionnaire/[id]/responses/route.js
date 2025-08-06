import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function POST(req, { params }) {
  try {
    const questionnaireId = Number(params.id)
    const { answers, userId } = await req.json()

    const response = await prisma.response.create({
      data: {
        questionnaireId,
        userId: userId || null,
        answers: {
          create: answers.map((ans) => ({
            questionId: ans.questionId,
            optionId: ans.optionId ?? null,
            text: ans.text ?? null,
          })),
        },
      },
    })

    return NextResponse.json({ data: { responseId: response.id } }, { status: 201 })
  } catch (error) {
    console.error('Save responses error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
