import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(req, { params }) {
  const questionnaireId = Number(params.id)
  // این فرض که کاربر لاگین است و userId را در کوئری ارسال می‌کند
  const { searchParams } = new URL(req.url)
  const userId = Number(searchParams.get('userId'))

  if (!userId) {
    return NextResponse.json({ exists: false })
  }

  const exists = await prisma.response.findFirst({
    where: { questionnaireId, userId },
    select: { id: true },
  })

  return NextResponse.json({ exists: Boolean(exists) })
}
