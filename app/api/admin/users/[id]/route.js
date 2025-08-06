// app/api/admin/users/[id]/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PATCH(request, { params }) {
  const id   = parseInt(params.id, 10);
  const body = await request.json();
  // فقط فیلدهای قابل ویرایش
  const data = {};
  if (body.name   !== undefined) data.name   = body.name;
  if (body.email  !== undefined) data.email  = body.email;
  if (body.mobile !== undefined) data.mobile = body.mobile;
  if (body.role   !== undefined) data.role   = body.role;

  const updated = await prisma.user.update({
    where: { id },
    data,
  });
  return NextResponse.json(updated);
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id, 10);
  await prisma.user.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
