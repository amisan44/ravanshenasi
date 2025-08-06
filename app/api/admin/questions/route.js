import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const questionnaireId = parseInt(searchParams.get("questionnaireId"), 10)
  if (isNaN(questionnaireId)) {
    return NextResponse.json({ error: "questionnaireId is required" }, { status: 400 })
  }
  try {
    const questions = await prisma.question.findMany({
      where: { questionnaireId },
      include: { answerOptions: true },
      orderBy: { order: "asc" },
    })
    return NextResponse.json(questions)
  } catch (error) {
    console.error("GET /api/admin/questions error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(req) {
  try {
    const body = await req.json()
    const { questionnaireId, text, inputType, order, required, answerOptions } = body

    const question = await prisma.question.create({
      data: {
        text,
        inputType,
        order,
        required,
        questionnaire: { connect: { id: parseInt(questionnaireId, 10) } },
        answerOptions: {
          create: (answerOptions || []).map((opt, idx) => ({
            text: opt.text,
            value: opt.text,       // برای فیلد value
            score: opt.score || 0,  // امتیاز
            order: idx,             // ترتیب
          })),
        },
      },
      include: { answerOptions: true },
    })

    return NextResponse.json(question, { status: 201 })
  } catch (error) {
    console.error("POST /api/admin/questions error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
