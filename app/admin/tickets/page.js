// app/admin/tickets/page.js
import prisma from '@/lib/prisma';
import AdminTicketList from '@/components/admin/AdminTicketList';

export default async function AdminTicketsPage() {
  const tickets = await prisma.ticket.findMany({
    include: {
      user: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">مدیریت تیکت‌ها</h1>
      <AdminTicketList tickets={tickets} />
    </div>
  );
}
