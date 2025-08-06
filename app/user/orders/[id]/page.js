import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import OrderDetailsClient from './OrderDetailsClient';

export default async function OrderDetailPage(props) {
  const params = await props.params;
  console.log('params:', params); // برای تست مجدد
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return <p className="p-6 text-red-500">لطفاً ابتدا وارد شوید.</p>;
  }
  const orderId = parseInt(params.id, 10);
  if (isNaN(orderId)) return notFound();

  const order = await prisma.order.findFirst({
    where: { id: orderId, userId: session.user.id },
    select: {
      id: true,
      createdAt: true,
      price: true,
      period: true,
      status: true,
      serviceType: { select: { name: true, inputType: true } },
      serviceDetails: true,
    },
  });

  if (!order) return notFound();

  return <OrderDetailsClient initialOrder={JSON.stringify(order)} />;
}
