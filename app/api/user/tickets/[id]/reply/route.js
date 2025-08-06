// app/api/user/tickets/[id]/reply/route.js
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function POST(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { message } = await req.json();
  const ticketId = parseInt(params.id, 10);

  const ticket = await prisma.ticket.findUnique({
    where: { id: ticketId, userId: session.user.id },
  });
  if (!ticket) return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });

  await prisma.ticketReply.create({
    data: {
      ticketId,
      userId: session.user.id,
      message,
    },
  });

  return NextResponse.json({ success: true });
}
