// app/api/admin/tickets/[id]/reply/route.js
import prisma from '@/lib/prisma';

export async function POST(req, { params }) {
  const ticketId = parseInt(params.id);
  const { message } = await req.json();

  // فرض می‌کنیم ادمین id=1 است. اگر از session استفاده می‌کنی جایگزین کن.
  const adminUserId = 1;

  const reply = await prisma.ticketReply.create({
    data: {
      ticketId,
      userId: adminUserId,
      message,
    },
    include: { user: true },
  });

  return Response.json(reply);
}
