// app/api/user/order-notes/route.js
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import prisma from '@/lib/prisma'
import { decrypt } from '@/lib/encryption' // خط تغییر یافته: از encryption به جای crypto استفاده شود

export async function GET(request) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const orderId = parseInt(searchParams.get('orderId'), 10)

  if (isNaN(orderId)) {
    return NextResponse.json({ error: 'Invalid orderId' }, { status: 400 })
  }

  // بررسی مالکیت سفارش
  const order = await prisma.order.findFirst({
    where: {
      id: orderId,
      userId: session.user.id,
    },
  })

  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  // واکشی یادداشت محرمانه
  const note = await prisma.orderNote.findFirst({
    where: { orderId },
  })

  if (!note) {
    return NextResponse.json({ note: null })
  }

  // رمزگشایی محتوا
  let decryptedContent = ''
  try {
    // در اینجا تابع decrypt از lib/encryption.js استفاده خواهد شد
    decryptedContent = decrypt(note.content) 
  } catch (err) {
    console.error('Decryption error:', err)
    return NextResponse.json({ error: 'Failed to decrypt content' }, { status: 500 })
  }

  return NextResponse.json({
    note: {
      id: note.id,
      orderId: note.orderId,
      content: decryptedContent,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    },
  })
}