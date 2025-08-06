import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(req) {
  const url = new URL(req.url)
  const page = parseInt(url.searchParams.get('page') || '1', 10)
  const pageSize = parseInt(url.searchParams.get('pageSize') || '10', 10)
  const search = url.searchParams.get('search') || ''
  const questionnaireIdsParam = url.searchParams.get('questionnaireIds') || ''
  const questionnaireIds = questionnaireIdsParam
    .split(',')
    .map((v) => parseInt(v, 10))
    .filter(Boolean)

  // ساخت فیلتر پویا
  const where = {}
  if (search) {
    where.OR = [
      { user: { name: { contains: search, mode: 'insensitive' } } },
      { questionnaire: { title: { contains: search, mode: 'insensitive' } } },
    ]
  }
  if (questionnaireIds.length) {
    where.questionnaireId = { in: questionnaireIds }
  }

  // واکشی پاسخ‌ها با اطلاعات کامل
  const [responses, total] = await Promise.all([
    prisma.response.findMany({
      where,
      include: {
        user: { select: { id: true, name: true } },
        questionnaire: { select: { id: true, title: true } },
        answers: {
          include: {
            option: { select: { score: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.response.count({ where }),
  ])

  // واکشی تمام scoreRanges برای پرسشنامه‌های موجود
  const usedQuestionnaireIds = [...new Set(responses.map((r) => r.questionnaire.id))]
  const allScoreRanges = await prisma.scoreRange.findMany({
    where: { questionnaireId: { in: usedQuestionnaireIds } },
  })

  // محاسبه نتیجه هر پاسخ
  const data = responses.map((r) => {
    const totalScore = r.answers.reduce((sum, a) => sum + (a.option?.score || 0), 0)

    const rangesForQuestionnaire = allScoreRanges.filter(
      (range) => range.questionnaireId === r.questionnaire.id
    )

    const matchedRange = rangesForQuestionnaire.find(
      (range) =>
        totalScore >= Number(range.minScore) && totalScore <= Number(range.maxScore)
    )

    return {
      id: r.id,
      user: r.user?.name || '—',
      questionnaire: r.questionnaire.title,
      questionnaireId: r.questionnaire.id,
      createdAt: r.createdAt,
      totalScore,
      result: matchedRange?.description || '—',
    }
  })

  return NextResponse.json({ data, total })
}
