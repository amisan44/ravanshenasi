// app/api/admin/users/route.js

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';
import prisma from '@/lib/prisma';
import { hash } from 'bcryptjs';

/**
 * GET /api/admin/users?page=1&size=20
 * برمی‌گرداند: { users: Array<...>, totalCount: number }
 */
export async function GET(request, { params }) {
  // بررسی سشن و نقش ادمین
  const session = await getServerSession(authOptions);
  if (!session?.user?.role || session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // پارس صفحه‌بندی از کوئری‌استرینگ
  const { searchParams } = new URL(request.url);
  const page     = parseInt(searchParams.get('page') || '1', 10);
  const size     = parseInt(searchParams.get('size') || '20', 10);
  const skip     = (page - 1) * size;

  try {
    const [users, totalCount] = await Promise.all([
      prisma.user.findMany({
        skip,
        take: size,
        orderBy: { id: 'asc' },
        select: {
          id: true,
          name: true,
          email: true,
          mobile: true,
          role: true,
        },
      }),
      prisma.user.count(),
    ]);

    return NextResponse.json({ users, totalCount });
  } catch (error) {
    console.error('GET /api/admin/users error:', error);
    return NextResponse.json({ users: [], totalCount: 0 }, { status: 500 });
  }
}

/**
 * POST /api/admin/users
 * بدنه: { name, email, mobile, password, role }
 * برمی‌گرداند: { message, user: { id } }
 */
export async function POST(request, { params }) {
  // بررسی سشن و نقش ادمین
  const session = await getServerSession(authOptions);
  if (!session?.user?.role || session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { name, email, mobile, password, role } = body;

  // اعتبارسنجی
  if (!name || !email || !mobile || !password || !role) {
    return NextResponse.json({ error: 'تمام فیلدها الزامی است.' }, { status: 400 });
  }

  try {
    // بررسی وجود کاربر با ایمیل یا موبایل
    const exists = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { mobile }],
      },
    });
    if (exists) {
      return NextResponse.json({ error: 'کاربر با این ایمیل یا موبایل وجود دارد.' }, { status: 400 });
    }

    // هش کردن پسورد
    const hashed = await hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, mobile, password: hashed, role },
    });

    return NextResponse.json(
      { message: 'کاربر با موفقیت ایجاد شد.', user: { id: user.id } },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/admin/users error:', error);
    return NextResponse.json({ error: 'خطای داخلی سرور' }, { status: 500 });
  }
}
