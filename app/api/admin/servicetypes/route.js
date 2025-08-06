// app/api/admin/servicetypes/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const url  = new URL(request.url);
  const page = parseInt(url.searchParams.get('page') || '1', 10);
  const size = parseInt(url.searchParams.get('size') || '10', 10);
  const skip = (page - 1) * size;

  const [types, totalCount] = await Promise.all([
    prisma.serviceType.findMany({
      skip,
      take: size,
      orderBy: { id: 'asc' },
    }),
    prisma.serviceType.count(),
  ]);

  return NextResponse.json({ types, totalCount });
}
export async function POST(request) {
  const body = await request.json();
  const { id, name, inputType } = body;

  const newType = await prisma.serviceType.create({
    data: {
      id, // چون آیدی دستی وارد می‌شود
      name,
      inputType,
    },
  });

  return NextResponse.json(newType, { status: 201 });
}
