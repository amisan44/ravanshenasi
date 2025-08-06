// app/api/admin/orders/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get('page') || '1', 10);
  const size = parseInt(url.searchParams.get('size') || '10', 10);
  const skip = (page - 1) * size;

  // واکشی داده‌های صفحه جاری و تعداد کل
  const [ orders, totalCount ] = await Promise.all([
    prisma.order.findMany({
      skip,
      take: size,
      orderBy: { createdAt: 'desc' },
      include: {
        user:        { select: { id: true, name: true, email: true } },
        serviceType: { select: { id: true, name: true } },
      },
    }),
    prisma.order.count(),
  ]);

  return NextResponse.json({ orders, totalCount });
}
