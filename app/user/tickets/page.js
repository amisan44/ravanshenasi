// app/user/tickets/page.js
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";
import TicketListClient from "@/components/tickets/TicketListClient";

export default async function UserTicketsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return (
      <div className="p-6 text-red-500">
        برای مشاهده تیکت‌ها ابتدا وارد شوید.
      </div>
    );
  }

  const tickets = await prisma.ticket.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      status: true,
      createdAt: true,
    },
  });

  return (
    <div className="p-6 bg-white shadow rounded">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-[15px]">تیکت‌های من</h1>
        <a href="/user/tickets/new" className="btn btn-primary text-[12px] bg-blue-600 p-2 text-white rounded-[5px]">
          ثبت تیکت جدید
        </a>
      </div>
      {/* Pass initial tickets down; filtering happens در کلاینت */}
      <TicketListClient initialTickets={tickets} />
    </div>
  );
}
