// app/api/admin/servicetypes/[id]/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PATCH(request, { params }) {
  const id   = parseInt(params.id, 10);
  const body = await request.json();
  // فقط فیلدهای name و inputType را به‌روزرسانی می‌کنیم
  const data = {};
  if (body.name      !== undefined) data.name      = body.name;
  if (body.inputType !== undefined) data.inputType = body.inputType;

  const updated = await prisma.serviceType.update({
    where: { id },
    data,
  });
  return NextResponse.json(updated);
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id, 10);
  await prisma.serviceType.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
