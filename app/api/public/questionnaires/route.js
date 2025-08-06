import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const page = parseInt(searchParams.get('page')) || 1
  const take = 6
  const search = searchParams.get('search') || ''

  // دسته‌بندی
  const categoryIdsParam = searchParams.get('categoryIds') || ''
  const categoryIds = categoryIdsParam
    .split(',')
    .map((v) => parseInt(v))
    .filter((n) => !isNaN(n))

  // پولی/رایگان
  const paidParam = searchParams.get('paid') // 'free' | 'paid' | null
  let paidFilter = {}
  if (paidParam === 'free') paidFilter = { isPaid: false }
  if (paidParam === 'paid') paidFilter = { isPaid: true }

  // ساخت شرط
  const where = {
    AND: [
      search
        ? { title: { contains: search } }
        : {},
      categoryIds.length
        ? { categoryId: { in: categoryIds } }
        : {},
      paidParam
        ? paidFilter
        : {},
    ].filter((clause) => Object.keys(clause).length > 0),
  }

  const [questionnaires, total] = await Promise.all([
    prisma.questionnaire.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * take,
      take,
      select: {
        id: true,
        slug: true,
        title: true,
        imageUrl: true,
        isPaid: true,
       category: { select: { id: true, name: true, slug: true } },
      },
    }),
    prisma.questionnaire.count({ where }),
  ])

  return NextResponse.json({ data: questionnaires, total })
}
