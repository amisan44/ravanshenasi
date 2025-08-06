// app/api/admin/domains/[id]/route.js
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../../auth/[...nextauth]/route';
import prisma from '@/lib/prisma';

export async function PUT(request, { params }) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const id = parseInt(params.id, 10);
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
    const domain = await prisma.domain.update({
      where: { id },
      data: { name, year, price, response }
    });
    return NextResponse.json({ message: 'با موفقیت ویرایش شد.', domain });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const id = parseInt(params.id, 10);
  try {
    await prisma.domain.delete({ where: { id } });
    return NextResponse.json({ message: 'با موفقیت حذف شد.' });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 });
  }
}
