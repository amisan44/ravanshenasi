// app/admin/tickets/[id]/page.js
import prisma from '@/lib/prisma';
import TicketDetails from '@/components/admin/TicketDetails';

export default async function AdminTicketDetailPage({ params }) {
  const ticketId = parseInt(params.id);

  const ticket = await prisma.ticket.findUnique({
    where: { id: ticketId },
    include: {
      user: true,
      replies: {
        orderBy: { createdAt: 'asc' },
        include: { user: true },
      },
    },
  });

  if (!ticket) return <div className="p-6">تیکت پیدا نشد</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded">
      <TicketDetails ticket={ticket} isAdmin={true} />
    </div>
  );
}
