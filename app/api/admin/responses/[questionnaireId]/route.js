// 📁 app/api/admin/responses/[questionnaireId]/route.js
export async function GET(req, { params }) {
  try {
    const { questionnaireId } = params
    const responses = await prisma.userResponse.findMany({
      where: { questionnaireId: parseInt(questionnaireId) },
      include: {
        question: true,
        user: true,
        answerOption: true
      }
    })
    return NextResponse.json({ data: responses })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
