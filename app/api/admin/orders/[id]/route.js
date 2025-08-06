// app/api/admin/orders/[id]/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function DELETE(request, { params }) {
  const id = parseInt(params.id, 10);
  await prisma.order.delete({ where: { id } });
  return NextResponse.json({ success: true });
}

export async function PATCH(request, { params }) {
    const id   = parseInt(params.id, 10);
    const body = await request.json();
    // فقط فیلدهای دریافتی را در data قرار می‌دهیم:
    const data = {};
    for (const key of ['serviceTypeId','price','period','status','serviceDetails']) {
      if (body[key] !== undefined) data[key] = body[key];
    }
    const order = await prisma.order.update({ where: { id }, data });
    return NextResponse.json(order);
  }
  
