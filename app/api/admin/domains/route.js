// app/api/admin/domains/route.js
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const page     = parseInt(searchParams.get('page') || '1', 10);
  const size     = parseInt(searchParams.get('size') || '20', 10);
  const skip     = (page - 1) * size;

  try {
    const [domains, totalCount] = await Promise.all([
      prisma.domain.findMany({
        skip,
        take: size,
        orderBy: [{ name: 'asc' }, { year: 'asc' }],
        select: { id: true, name: true, year: true, price: true, response: true }
      }),
      prisma.domain.count(),
    ]);
    return NextResponse.json({ domains, totalCount });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ domains: [], totalCount: 0 }, { status: 500 });
  }
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body;
  try { body = await request.json(); }
  catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { name, year, price, response } = body;
  if (!name || typeof year !== 'number' || typeof price !== 'number' || !response) {
    return NextResponse.json({ error: 'تمام فیلدها الزامی است.' }, { status: 400 });
  }

  try {
    const domain = await prisma.domain.create({
      data: { name, year, price, response }
    });
    return NextResponse.json({ message: 'با موفقیت اضافه شد.', domain }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 });
  }
}
