import { NextResponse } from 'next/server'
import  prisma from '@/lib/prisma'

// POST - ایجاد رنج امتیاز
export async function POST(req) {
  try {
    const body = await req.json()
    const { questionnaireId, minScore, maxScore, description } = body

    const created = await prisma.scoreRange.create({
      data: {
        questionnaireId,
        minScore,
        maxScore,
        description,
      },
    })

    return NextResponse.json(created)
  } catch (error) {
    console.error('POST /score-ranges error:', error)
    return NextResponse.json({ error: 'خطا در ایجاد رنج امتیاز' }, { status: 500 })
  }
}

// GET - لیست رنج‌های یک پرسشنامه خاص
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const questionnaireId = parseInt(searchParams.get('questionnaireId'))

    if (isNaN(questionnaireId)) {
      return NextResponse.json({ error: 'شناسه پرسشنامه معتبر نیست' }, { status: 400 })
    }

    const ranges = await prisma.scoreRange.findMany({
      where: { questionnaireId },
      orderBy: { minScore: 'asc' },
    })

    return NextResponse.json(ranges)
  } catch (error) {
    console.error('GET /score-ranges error:', error)
    return NextResponse.json({ error: 'خطا در واکشی رنج امتیاز' }, { status: 500 })
  }
}
