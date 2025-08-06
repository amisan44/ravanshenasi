// app/api/admin/stats/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const [userCount, orderCount, serviceCount, invoiceCount, domainCount] = await Promise.all([
      prisma.user.count(),
      prisma.order.count(),
      prisma.service.count(),
      prisma.invoice.count(),
      prisma.domain.count(),
    ]);

    const lastUsers = await prisma.user.findMany({
      orderBy: { id: 'desc' },
      take: 5,
      select: { id: true, name: true, email: true }
    });

    const lastOrders = await prisma.order.findMany({
      orderBy: { id: 'desc' },
      take: 5,
      select: { id: true, price: true, createdAt: true }
    });

    return NextResponse.json({
      userCount,
      orderCount,
      serviceCount,
      invoiceCount,
      domainCount,
      lastUsers,
      lastOrders
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'خطا در دریافت آمار' }, { status: 500 });
  }
}
