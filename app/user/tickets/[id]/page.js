// app/user/tickets/[id]/page.js
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/lib/prisma';
import TicketReplyForm from '@/components/tickets/TicketReplyForm';
import { notFound } from 'next/navigation';

export default async function TicketDetailsPage(props) {
  // ۱. اعتبارسنجی کاربر
  const session = await getServerSession(authOptions);
  if (!session) {
    return <p className="text-red-600 p-6">لطفاً ابتدا وارد شوید.</p>;
  }

  // ۲. حل کردن Promiseِ params
  const params = await props.params;
  const rawId = params?.id;
  const ticketId = rawId && !isNaN(+rawId) ? parseInt(rawId, 10) : null;
  if (!ticketId) return notFound();

  // ۳. واکشی تیکت
  const ticket = await prisma.ticket.findFirst({
    where: { id: ticketId, userId: session.user.id }
  });
  if (!ticket) return notFound();

  // ۴. واکشی پاسخ‌ها
  const replies = await prisma.ticketReply.findMany({
    where: { ticketId },
    orderBy: { createdAt: 'asc' },
    include: { user: { select: { id: true, name: true, role: true } } }
  });

  // ۵. رندر صفحه
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-xl font-bold mb-4">جزئیات تیکت: {ticket.title}</h1>
      <div className="mb-4 space-y-1 text-sm">
        <p><strong>وضعیت:</strong> {ticket.status}</p>
        {ticket.department && <p><strong>واحد:</strong> {ticket.department}</p>}
        <p><strong>ارسال شده در:</strong> {new Date(ticket.createdAt).toLocaleString()}</p>
      </div>

      <div className="p-4 border rounded bg-gray-50 mb-6">
        <div dangerouslySetInnerHTML={{ __html: ticket.message }} />
        {ticket.fileUrl && (
          <div className="mt-2">
            فایل پیوست: <a href={ticket.fileUrl} className="text-blue-600 underline" target="_blank">دانلود</a>
          </div>
        )}
      </div>

      {replies.length > 0 && (
        <div className="space-y-4 mb-8">
          <h2 className="text-lg font-semibold">پاسخ‌ها</h2>
          {replies.map(reply => (
            <div
              key={reply.id}
              className={
                `p-4 border rounded ` +
                (reply.user?.role === 'admin'
                  ? 'bg-yellow-50 border-yellow-300'
                  : 'bg-gray-100 border-gray-300')
              }
            >
              <p className="mb-1 text-sm font-medium">
                {reply.user?.role === 'admin' ? 'پشتیبانی' : 'شما'}:
              </p>
              <div dangerouslySetInnerHTML={{ __html: reply.message }} />
              <p className="text-xs text-gray-500 mt-2">
                {new Date(reply.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}

      <TicketReplyForm ticketId={ticket.id} />
    </div>
  );
}
