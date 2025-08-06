// app/api/user/invoices/[id]/route.js
import { NextResponse } from 'next/server'
import prisma from '../../../../../lib/prisma'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '../../../auth/[...nextauth]/route'

export async function GET(request, context) {
  // 1. احراز هویت
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // 2. await کردن params
  const { params } = context
  const { id: idParam } = await params    // ← این‌جا مهم است
  const id = parseInt(idParam, 10)
  if (isNaN(id)) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
  }

  // 3. واکشی فاکتور
  const invoice = await prisma.invoice.findUnique({
    where: { id },
    include: { serviceType: true }
  })

  // 4. بررسی مالکیت یا وجود فاکتور
  if (!invoice || invoice.userId !== session.user.id) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  // 5. بازگردانی JSON
  return NextResponse.json(invoice)
}
