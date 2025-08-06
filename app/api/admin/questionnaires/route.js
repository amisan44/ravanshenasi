import { NextResponse } from 'next/server'
import { PrismaClient }   from '@prisma/client'
import slugify            from 'slugify'

const prisma = new PrismaClient()

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const search   = searchParams.get('search')   || ''
    const page     = parseInt(searchParams.get('page') || '1', 10)
    const pageSize = parseInt(searchParams.get('pageSize') || '10', 10)
    const skip     = (page - 1) * pageSize

    const total = await prisma.questionnaire.count({
      where: { title: { contains: search } }
    })

    const data = await prisma.questionnaire.findMany({
      where: { title: { contains: search } },
      include: { category: true },
      orderBy: { createdAt: 'desc' },
      skip,
      take: pageSize,
    })

    return NextResponse.json({ data, total, page, pageSize })
  } catch (error) {
    console.error('Questionnaires GET error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(req) {
  try {
    const {
      title,
      slug: inputSlug,
      description,
      ownerId,
      editorIds = [],
      categoryId,
      imageUrl,
      isPaid = false,
      price = null
    } = await req.json()

    const slug = inputSlug
      ? slugify(inputSlug, { lower: true, strict: true })
      : slugify(title,     { lower: true, strict: true })

    const data = {
      title,
      slug,
      description,
      imageUrl: imageUrl || null,
      isPaid,
      price: price !== null ? Number(price) : null,
      ownerId: Number(ownerId),
      categoryId: categoryId ? Number(categoryId) : null,
    }

    if (Array.isArray(editorIds) && editorIds.length > 0) {
      data.editors = {
        create: editorIds.map((uid) => ({
          userId: Number(uid),
          canEdit: true,
        }))
      }
    }

    const created = await prisma.questionnaire.create({ data })
    return NextResponse.json({ data: created }, { status: 201 })
  } catch (error) {
    console.error('Questionnaires POST error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// برای عملیات روی یک پرسشنامهٔ مشخص (PUT و DELETE)
export async function PUT(req, { params }) {
  try {
    const id = Number(params.id)
    const {
      title,
      slug: inputSlug,
      description,
      editorIds = [],
      categoryId,
      imageUrl,
       isPaid = false,
       price = null,
    } = await req.json()

    const slug = inputSlug
      ? slugify(inputSlug, { lower: true, strict: true })
      : slugify(title,     { lower: true, strict: true })

    const data = {
      title,
      slug,
      description,
      imageUrl: imageUrl || null,
      isPaid,
      price: price !== null ? price : null,
      categoryId: categoryId ? Number(categoryId) : null,
      updatedAt: new Date()
    }

    // اگر ویرایشگرها ارسال شده‌اند، ابتدا حذف و سپس ایجاد مجدد کن
    if (Array.isArray(editorIds)) {
      await prisma.questionnaireEditor.deleteMany({ where: { questionnaireId: id } })
      if (editorIds.length > 0) {
        data.editors = {
          create: editorIds.map((uid) => ({
            userId: Number(uid),
            canEdit: true,
          }))
        }
      }
    }

    const updated = await prisma.questionnaire.update({
      where: { id },
      data,
    })
    return NextResponse.json({ data: updated })
  } catch (error) {
    console.error('Questionnaires PUT error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function DELETE(req, { params }) {
  try {
    const id = Number(params.id)
    await prisma.questionnaire.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Questionnaires DELETE error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
