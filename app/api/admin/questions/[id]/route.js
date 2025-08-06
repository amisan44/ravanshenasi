import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function PUT(req, context) {
  try {
    // await params
    const { params } = context
    const { id: idParam } = await params
    const id = parseInt(idParam, 10)

    const body = await req.json()
    let { text, inputType, order, required, answerOptions } = body

    // ensure numeric order
    order = parseInt(order, 10) || 0
    required = Boolean(required)

    // remove old options
    await prisma.answerOption.deleteMany({ where: { questionId: id } })

    // update question core fields
    const updatedQuestion = await prisma.question.update({
      where: { id },
      data: {
        text,
        inputType,
        order,
        required,
      }
    })

    // create new answer options if provided
    let newOptions = []
    if (Array.isArray(answerOptions)) {
      newOptions = await Promise.all(answerOptions.map(async (opt, idx) => {
        return prisma.answerOption.create({
          data: {
            questionId: id,
            text: opt.text,
            value: opt.value ?? opt.text,
            score: Number(opt.score) || 0,
            order: idx
          }
        })
      }))
    }

    return NextResponse.json({
      ...updatedQuestion,
      answerOptions: newOptions
    })
  } catch (error) {
    console.error("PUT /api/admin/questions/[id] error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function DELETE(req, context) {
  try {
    const { params } = context
    const { id: idParam } = await params
    const id = parseInt(idParam, 10)

    await prisma.answerOption.deleteMany({ where: { questionId: id } })
    await prisma.question.delete({ where: { id } })
    return NextResponse.json({ message: "Deleted" })
  } catch (error) {
    console.error("DELETE /api/admin/questions/[id] error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
