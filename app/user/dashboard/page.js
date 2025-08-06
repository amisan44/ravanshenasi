// File: app/dashboard/page.js (Server Component)
import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import prisma from '@/lib/prisma';
import Link from 'next/link';
import React from 'react';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    // Redirect to login page
    return (<div className="p-6 text-center">
      <p>لطفاً ابتدا وارد شوید.</p>
      <Link href="/api/auth/signin" className="text-blue-600 underline">ورود</Link>
    </div>);
  }

  const userId = session.user.id;

  // ۱. آخرین پرسشنامه‌های پر شده
  const recentResponses = await prisma.response.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: 5,
    include: {
      questionnaire: { select: { id: true, title: true, slug: true } },
      answers: { include: { option: { select: { score: true } } } }
    }
  });

  // محاسبه امتیاز هر پاسخ (جمع score گزینه‌ها)
  const scoredResponses = recentResponses.map(r => {
    const score = r.answers.reduce((sum, a) => sum + (a.option?.score || 0), 0);
    return { id: r.id, questionnaire: r.questionnaire, score, date: r.createdAt };
  });

  // ۲. آخرین تیکت‌های ارسال شده
  const recentTickets = await prisma.ticket.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: 5
  });

  // ۳. ۵ تا از امتیازاتی که از پر کردن پرسشنامه‌ها به دست آورده (بالاترین یا آخرین؟ فرض می‌کنیم بالاترین)
  const topScores = scoredResponses
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">داشبورد شما</h1>

      {/* آخرین پرسشنامه‌های پر شده */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">آخرین پرسشنامه‌های پر شده</h2>
        <ul className="space-y-2">
          {scoredResponses.map(r => (
            <li key={r.id} className="border rounded p-4 flex justify-between items-center">
              <Link href={`/questionnaires/${r.questionnaire.slug}`} className="text-blue-600">
                {r.questionnaire.title}
              </Link>
              <span className="text-gray-600">{new Date(r.date).toLocaleDateString('fa-IR')}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* آخرین تیکت‌ها */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">آخرین تیکت‌های ارسال شده</h2>
        <ul className="space-y-2">
          {recentTickets.map(t => (
            <li key={t.id} className="border rounded p-4">
              <p className="font-medium">{t.title}</p>
              <p className="text-sm text-gray-600">{t.department || 'عمومی'}</p>
              <span className="text-gray-500 text-xs">{new Date(t.createdAt).toLocaleString('fa-IR')}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ۵ امتیاز برتر */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">۵ امتیاز برتر شما</h2>
        <ul className="space-y-2">
          {topScores.map((r,i) => (
            <li key={r.id} className="border rounded p-4 flex justify-between">
              <span>{i+1}. {r.questionnaire.title}</span>
              <span className="font-bold">{r.score} امتیاز</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
