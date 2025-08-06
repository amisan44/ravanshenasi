import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET: لیست دسته‌بندی‌ها با جستجو و صفحه‌بندی
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const search = searchParams.get('search') || ''
    const page = parseInt(searchParams.get('page') || '1', 10)
    const pageSize = parseInt(searchParams.get('pageSize') || '10', 10)
    const skip = (page - 1) * pageSize

    const total = await prisma.category.count({
      where: { name: { contains: search } },
    })

    const data = await prisma.category.findMany({
      where: { name: { contains: search } },
      orderBy: { name: 'asc' },
      skip,
      take: pageSize,
    })

    return NextResponse.json({ data, total, page, pageSize })
  } catch (error) {
    console.error('GET categories error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// POST: ایجاد دسته‌بندی
export async function POST(req) {
  try {
    const { name, slug, imageUrl } = await req.json()

    const created = await prisma.category.create({
      data: {
        name,
        slug,
        imageUrl,
      },
    })

    return NextResponse.json({ data: created }, { status: 201 })
  } catch (error) {
    console.error('POST categories error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
