// File: app/questionnaires/[slug]/pay/page.js (Server Component)
import PaymentPageClient from './page.client';
import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma';

export default async function PaymentPage({ params }) {
  const q = await prisma.questionnaire.findUnique({
    where: { slug: params.slug },
    select: { title: true, price: true, isPaid: true }
  });
  if (!q || !q.isPaid) notFound();
  return <PaymentPageClient title={q.title} price={q.price.toString()} slug={params.slug} />;
}
