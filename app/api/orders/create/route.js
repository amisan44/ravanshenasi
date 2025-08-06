// app/api/orders/create/route.js
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '../../auth/[...nextauth]/route'
import prisma from '../../../../lib/prisma'

export async function POST(request) {
  // 1. اعتبارسنجی سشن
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'لطفا ابتدا وارد شوید.' }, { status: 401 })
  }

  // 2. یافتن کاربر بر اساس ایمیل
  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  })
  if (!user) {
    return NextResponse.json({ error: 'کاربر یافت نشد.' }, { status: 401 })
  }

  // 3. پارس بدنه‌ی درخواست
  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'داده نامعتبر' }, { status: 400 })
  }
  const { items, serviceTypeId } = body

  // 4. ولیدیشن ورودی
  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: 'سبد خرید خالی است.' }, { status: 400 })
  }
  if (typeof serviceTypeId !== 'number' || serviceTypeId <= 0) {
    return NextResponse.json({ error: 'نوع سرویس نامعتبر است.' }, { status: 400 })
  }

  // 5. تعیین subscriptionType نهایی
  const incomingSubscriptionType = items[0]?.subscriptionType
  let finalSubscriptionType
  if (serviceTypeId === 1) {
    finalSubscriptionType = 'YEARLY'
  } else {
    finalSubscriptionType = incomingSubscriptionType || 'MONTHLY'
  }

  // 6. نگاشت انواع به تعداد ماه
  const monthsMap = {
    MONTHLY:    1,
    QUARTERLY:  3,
    SEMIANNUAL: 6,
    YEARLY:    12,
  }
  const monthsToAdd = monthsMap[finalSubscriptionType] ?? 1

  try {
    // 7. ساخت سفارش
    const totalPrice = items.reduce((sum, i) => sum + (i.price || 0), 0)
    const sanitizedDetails = items.map(({ serviceTypeId, subscriptionType, ...rest }) => rest)

    const order = await prisma.order.create({
      data: {
        userId:         user.id,
        serviceTypeId,
        serviceDetails: sanitizedDetails,
        price:          totalPrice,
        period:         monthsToAdd,
        status:         'pending',
      },
    })

    // 8. ساخت فاکتور مرتبط با dueDate براساس subscriptionType
    const start = new Date()
    const due   = new Date(
      start.getFullYear(),
      start.getMonth() + monthsToAdd,
      start.getDate()
    )

    const invoice = await prisma.invoice.create({
      data: {
        orderId:          order.id,
        userId:           user.id,
        serviceTypeId,
        description:      sanitizedDetails,
        startDate:        start,
        dueDate:          due,
        period:           monthsToAdd,
        subscriptionType: finalSubscriptionType,
        comment:          `سفارش شماره ${order.id}`,
        // payment و status به‌صورت پیش‌فرض پر می‌شوند
      },
    })

    // 9. پاسخ با شناسه‌های سفارش و فاکتور
    return NextResponse.json({
      success:   true,
      orderId:   order.id,
      invoiceId: invoice.id,
    })
  } catch (error) {
    console.error('Order Creation Error:', error)
    return NextResponse.json({ error: 'خطای داخلی سرور' }, { status: 500 })
  }
}
