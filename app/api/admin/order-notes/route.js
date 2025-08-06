import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { encrypt, decrypt } from '@/lib/encryption'

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const orderId = parseInt(searchParams.get('orderId') || '')

  if (isNaN(orderId)) return NextResponse.json({ error: 'Invalid orderId' }, { status: 400 })

  const note = await prisma.orderNote.findFirst({ where: { orderId } })

  return NextResponse.json({
    note: note
      ? { ...note, content: decrypt(note.content) }
      : null,
  })
}

export async function POST(req) {
  const body = await req.json()
  const { orderId, content } = body

  if (!orderId || !content) {
    return NextResponse.json({ success: false, error: 'Invalid input' }, { status: 400 })
  }

  const encryptedContent = encrypt(content)

  // اگر یادداشت موجود بود → آپدیت کن، وگرنه → بساز
  const existing = await prisma.orderNote.findFirst({ where: { orderId } })

  if (existing) {
    await prisma.orderNote.update({
      where: { id: existing.id },
      data: {
        content: encryptedContent,
      },
    })
  } else {
    await prisma.orderNote.create({
      data: {
        orderId,
        content: encryptedContent,
      },
    })
  }

  return NextResponse.json({ success: true })
}
