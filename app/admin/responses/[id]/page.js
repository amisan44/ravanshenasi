import { notFound } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import ResponseDetailClient from '@/components/admin/ResponseDetailClient'

export default async function ResponseDetailPage({ params }) {
  const id = Number(params?.id)
  if (!id || isNaN(id)) return notFound()

  const response = await prisma.response.findUnique({
    where: { id },
    include: {
      user: { select: { name: true } },
      questionnaire: { select: { id: true, title: true } },
      answers: {
        include: {
          question: { select: { text: true } },
          option: { select: { text: true, score: true } },
        },
      },
    },
  })
  if (!response) return notFound()

  const totalScore = response.answers.reduce(
    (sum, a) => sum + (a.option?.score || 0),
    0
  )

  const scoreRanges = await prisma.scoreRange.findMany({
    where: { questionnaireId: response.questionnaire.id },
    orderBy: { minScore: 'asc' },
  })

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">جزئیات پاسخ</h1>
      <p><strong>کاربر:</strong> {response.user.name}</p>
      <p><strong>پرسشنامه:</strong> {response.questionnaire.title}</p>
      <p><strong>تاریخ:</strong> {new Date(response.createdAt).toLocaleString()}</p>
      <p><strong>امتیاز کل:</strong> {totalScore}</p>

      <ResponseDetailClient
        totalScore={totalScore}
        answers={response.answers}
        scoreRanges={scoreRanges}
      />

      <Link href="/admin/responses" className="text-blue-600 hover:underline block mt-6">
        ← بازگشت به لیست
      </Link>
    </div>
  )
}
