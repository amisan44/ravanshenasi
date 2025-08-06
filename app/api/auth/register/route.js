import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hash } from 'bcryptjs';

export async function POST(request) {
  try {
    const { name, email, mobile, password, role } = await request.json();

    // ✅ اعتبارسنجی فیلدها
    if (!name || !email || !mobile || !password || !role) {
      return NextResponse.json(
        { error: 'تمام فیلدها الزامی است.' },
        { status: 400 }
      );
    }

    // ✅ بررسی صحت نقش کاربری
    const allowedRoles = ['user', 'partner'];
    if (!allowedRoles.includes(role)) {
      return NextResponse.json(
        { error: 'نقش انتخاب‌شده معتبر نیست.' },
        { status: 400 }
      );
    }

    // ✅ بررسی تکراری نبودن ایمیل یا موبایل
    const exists = await prisma.user.findFirst({
      where: {
        OR: [
          { email: email },
          { mobile: mobile }
        ]
      }
    });

    if (exists) {
      return NextResponse.json(
        { error: 'کاربری با این ایمیل یا موبایل وجود دارد.' },
        { status: 400 }
      );
    }

    // ✅ هش کردن رمز عبور
    const hashedPassword = await hash(password, 10);

    // ✅ ایجاد کاربر در دیتابیس
    const user = await prisma.user.create({
      data: {
        name,
        email,
        mobile,
        password: hashedPassword,
        role
      }
    });

    return NextResponse.json(
      {
        message: 'کاربر با موفقیت ایجاد شد.',
        user: { id: user.id }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Register User Error:', error);
    return NextResponse.json(
      { error: 'خطای سرور در ایجاد کاربر.' },
      { status: 500 }
    );
  }
}
