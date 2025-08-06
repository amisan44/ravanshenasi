// 📁 app/api/submit/response/route.js
export async function POST(req) {
  try {
    const body = await req.json()
    const { questionnaireId, responses, userId } = body

    for (const response of responses) {
      await prisma.userResponse.create({
        data: {
          userId,
          questionnaireId,
          questionId: response.questionId,
          answerText: response.answerText,
          answerOptionId: response.answerOptionId || null,
        }
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
