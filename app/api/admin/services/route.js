// app/api/admin/services/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const url  = new URL(request.url);
  const page = parseInt(url.searchParams.get('page') || '1', 10);
  const size = parseInt(url.searchParams.get('size') || '10', 10);
  const skip = (page - 1) * size;

  const [ services, totalCount ] = await Promise.all([
    prisma.service.findMany({
      skip,
      take: size,
      orderBy: { created_at: 'desc' },
      include: { serviceType: { select: { id: true, name: true } } },
    }),
    prisma.service.count(),
  ]);

  return NextResponse.json({ services, totalCount });
}

export async function POST(request) {
  const body = await request.json();
  const { title, description, price, serviceTypeId, sortOrder } = body;

  const newService = await prisma.service.create({
    data: {
      title,
      description,
      price,
      serviceTypeId,
      sortOrder,
    },
  });

  return NextResponse.json(newService, { status: 201 });
}
