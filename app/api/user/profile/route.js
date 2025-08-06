import { writeFile } from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../../api/auth/[...nextauth]/route';
import prisma from '@/lib/prisma';
import { NextResponse } from 'next/server';
import sharp from 'sharp';

export async function PUT(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const formData = await req.formData();

  const name = formData.get('name');
  const email = formData.get('email');
  const mobile = formData.get('mobile');
  const codemelli = formData.get('codemelli');
  const address = formData.get('address');
  const postalcode = formData.get('postalcode');
  const tel = formData.get('tel');
  const file = formData.get('photo');

  const profileData = {};
  if (codemelli) profileData.codemelli = codemelli;
  if (address) profileData.address = address;
  if (postalcode) profileData.postalcode = postalcode;
  if (tel) profileData.tel = tel;

  // اگر فایل تصویر وجود داشت، ذخیره و فشرده‌سازی
  if (file && typeof file === 'object') {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const fileName = uuidv4() + '.jpg';
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'profiles');
    await writeFile(
      path.join(uploadDir, fileName),
      await sharp(buffer)
        .resize(300, 300, { fit: 'cover' }) // مربع
        .jpeg({ quality: 70 })
        .toBuffer()
    );
    profileData.photoUrl = `/uploads/profiles/${fileName}`;
  }

  // به‌روزرسانی جدول user
  await prisma.user.update({
    where: { id: session.user.id },
    data: { name, email, mobile },
  });

  // ذخیره یا به‌روزرسانی جدول profile
  const existing = await prisma.profile.findUnique({
    where: { userId: session.user.id },
  });

  if (existing) {
    await prisma.profile.update({
      where: { userId: session.user.id },
      data: profileData,
    });
  } else {
    await prisma.profile.create({
      data: {
        userId: session.user.id,
        ...profileData,
      },
    });
  }

  return NextResponse.json({ success: true });
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      mobile: true,
      profile: true,
    },
  });

  return NextResponse.json(user);
}
