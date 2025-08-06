import { NextResponse } from 'next/server'
import { PrismaClient }   from '@prisma/client'
const prisma = new PrismaClient()

export async function PUT(req, { params }) {
  const id = Number(params.id)
  const {
    title,
    description,
    categoryId,
    imageUrl,
    isPaid,
    isActive,
    price = null
  } = await req.json()

  const data = {
    title,
    description,
    imageUrl: imageUrl || null,
    isPaid,
    isActive,
    price: price !== null ? price : null,
    categoryId: categoryId ? Number(categoryId) : null
  }

  const updated = await prisma.questionnaire.update({
    where: { id },
    data,
    include: { category: true }
  })
  return NextResponse.json({ data: updated })
}
