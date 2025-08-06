import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;

  // آمار کلی
  const [ordersCount, invoicesCount, ticketsCount] = await Promise.all([
    prisma.order.count({ where: { userId } }),
    prisma.invoice.count({ where: { userId } }),
    prisma.ticket.count({ where: { userId } }),
  ]);

  // تعداد سفارشات هر نوع سرویس
  const serviceTypes = await prisma.serviceType.findMany({
    select: {
      id: true,
      name: true,
      orders: {
        where: { userId },
        select: { id: true }
      }
    }
  });

  const serviceStats = serviceTypes.map(st => ({
    id: st.id,
    name: st.name,
    count: st.orders.length
  }));

  return NextResponse.json({
    ordersCount,
    invoicesCount,
    ticketsCount,
    serviceStats
  });
}
