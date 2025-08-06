import prisma from '@/lib/prisma';

export async function PUT(req, { params }) {
  const id = parseInt(params.id);
  const body = await req.json();
  const updated = await prisma.ticket.update({
    where: { id },
    data: { status: body.status },
  });
  return Response.json(updated);
}

export async function DELETE(req, { params }) {
  const id = parseInt(params.id);
  await prisma.ticket.delete({ where: { id } });
  return new Response(null, { status: 204 });
}
