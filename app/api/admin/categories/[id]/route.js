import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function PUT(req, { params }) {
  try {
    const id = parseInt(params.id)
    const { name, slug, imageUrl } = await req.json()

    const updated = await prisma.category.update({
      where: { id },
      data: { name, slug, imageUrl },
    })

    return NextResponse.json({ data: updated })
  } catch (error) {
    console.error('PUT category error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function DELETE(req, { params }) {
  try {
    const id = parseInt(params.id)
    await prisma.category.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
