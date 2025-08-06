// app/api/domains/prices/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  // پارس year (پیش‌فرض 1) و extensions (مثال "com,org,net")
  const year = parseInt(searchParams.get('year') || '1', 10);
  if (isNaN(year)) {
    return NextResponse.json({ error: 'year must be a number' }, { status: 400 });
  }

  const extsParam = searchParams.get('extensions'); // e.g. "com,org"
  let whereClause = { year };

  if (extsParam) {
    const exts = extsParam.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    if (exts.length) {
      whereClause = {
        ...whereClause,
        name: { in: exts }
      };
    }
  }

  try {
    const domains = await prisma.domain.findMany({
      where: whereClause,
      orderBy: { price: 'asc' }
    });
    const result = domains.map(d => ({ name: d.name, price: d.price }));
    return NextResponse.json(result);
  } catch (err) {
    console.error('API /api/domains/prices error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
