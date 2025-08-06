import { NextResponse } from 'next/server'
import prisma  from '@/lib/prisma'

// PUT - ویرایش رنج
export async function PUT(req, { params }) {
  try {
    const id = parseInt(params.id)
    const body = await req.json()
    const { minScore, maxScore, description } = body

    const updated = await prisma.scoreRange.update({
      where: { id },
      data: { minScore, maxScore, description },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('PUT /score-ranges/:id error:', error)
    return NextResponse.json({ error: 'خطا در ویرایش رنج امتیاز' }, { status: 500 })
  }
}

// DELETE - حذف رنج
export async function DELETE(_, { params }) {
  try {
    const id = parseInt(params.id)

    await prisma.scoreRange.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('DELETE /score-ranges/:id error:', error)
    return NextResponse.json({ error: 'خطا در حذف رنج امتیاز' }, { status: 500 })
  }
}
