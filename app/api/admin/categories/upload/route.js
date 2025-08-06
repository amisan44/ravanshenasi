import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

// غیرفعال کردن default bodyParser
export const config = { api: { bodyParser: false } };

export async function POST(req) {
  try {
    // 1. خواندن فرمِ چندبخشی
    const formData = await req.formData();
    const file = formData.get('image');
    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'فایل معتبر نیست' }, { status: 400 });
    }

    // 2. استخراج نام و داده‌ی باینری
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 3. ساخت پوشه در صورت عدم وجود
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'categories');
    await fs.mkdir(uploadDir, { recursive: true });

    // 4. تعیین نام یکتا (timestamp + نام اصلی)
    const timestamp = Date.now();
    const originalName = file.name.replace(/\s+/g, '_');
    const filename = `${timestamp}_${originalName}`;
    const filePath = path.join(uploadDir, filename);

    // 5. نوشتن فایل روی دیسک
    await fs.writeFile(filePath, buffer);

    // 6. برگرداندن آدرس دسترسی
    const imageUrl = `/uploads/categories/${filename}`;
    return NextResponse.json({ data: { imageUrl } }, { status: 201 });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
