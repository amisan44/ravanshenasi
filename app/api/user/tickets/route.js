import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/lib/prisma';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const title     = formData.get('title');
    const target    = formData.get('target'); // order-123 یا dept-sales
    const message   = formData.get('message');
    const file      = formData.get('file');

    let department  = null;

if (target?.startsWith('dept-')) {
      department = target.replace('dept-', '');
    }

    let fileUrl = null;
    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const fileExt = path.extname(file.name) || '';
      const fileName = `${randomUUID()}${fileExt}`;
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');

      // 🔧 ساخت مسیر uploads اگر وجود نداشت
      await mkdir(uploadDir, { recursive: true });

      const filePath = path.join(uploadDir, fileName);
      await writeFile(filePath, buffer);
      fileUrl = `/uploads/${fileName}`;
    }

    const ticket = await prisma.ticket.create({
      data: {
        userId: session.user.id,
        department: department || null,
        title,
        message,
        fileUrl,
        status: 'open',
      }
    });

    return NextResponse.json({ message: 'تیکت با موفقیت ثبت شد.', ticket }, { status: 201 });
  } catch (err) {
    console.error('Ticket submission error:', err);
    return NextResponse.json({ error: 'خطا در ثبت تیکت.' }, { status: 500 });
  }
}
