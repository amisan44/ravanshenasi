import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient()


export async function GET(req, { params }) {
  const { slug } = await params;
  try {
    const questionnaire = await prisma.questionnaire.findUnique({
      where: { slug },
      include: {
        questions: {
          include: {
            answerOptions: true
          },
          orderBy: { order: 'asc' }
        }
      }
    })

    if (!questionnaire) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    return NextResponse.json({ data: questionnaire })
  } catch (error) {
    console.error('Questionnaire by slug GET error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
