import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const limit = parseInt(searchParams.get('limit')) || undefined

    const categories = await prisma.category.findMany({
      take: limit,
      orderBy: { id: 'desc' },
    })

    return NextResponse.json(categories)
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: 'خطا در دریافت دسته‌بندی‌ها' }, { status: 500 })
  }
}
