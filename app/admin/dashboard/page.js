// 📁 app/admin/dashboard/page.js

import prisma from '@/lib/prisma'
import Image from 'next/image'
import Link from 'next/link'

export default async function AdminDashboard() {
  const [userCount, questionnaireCount, categoryCount] = await Promise.all([
    prisma.user.count(),
    prisma.questionnaire.count(),
    prisma.category.count()
  ])

  const [latestUsers, latestResponses, latestQuestionnaires] = await Promise.all([
    prisma.user.findMany({
      take: 6,
      orderBy: { id: 'desc' },
      select: { id: true, name: true, email: true }
    }),
    prisma.response.findMany({
      take: 6,
      orderBy: { createdAt: 'desc' },
      include: {
        questionnaire: { select: { title: true } },
        user: { select: { name: true } }
      }
    }),
    prisma.questionnaire.findMany({
      take: 6,
      orderBy: { createdAt: 'desc' },
      select: { id: true, title: true }
    })
  ])

  return (
    <div className="p-6 space-y-8">
      {/* آمار کارت‌ها */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card title="تعداد کاربران" value={userCount} icon="👤" />
        <Card title="تعداد پرسشنامه‌ها" value={questionnaireCount} icon="📝" />
        <Card title="تعداد دسته‌بندی‌ها" value={categoryCount} icon="📂" />
      </div>

      {/* بخش پایین */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* آخرین کاربران */}
        <div>
          <h2 className="text-lg font-bold mb-2">آخرین کاربران</h2>
          <ul className="space-y-2 text-sm">
            {latestUsers.map(user => (
              <li key={user.id} className="border p-2 rounded">
                {user.name} ({user.email || '—'})
              </li>
            ))}
          </ul>
        </div>

        {/* آخرین پاسخ‌ها */}
        <div>
          <h2 className="text-lg font-bold mb-2">آخرین پاسخ‌ها</h2>
          <ul className="space-y-2 text-sm">
            {latestResponses.map(r => (
              <li key={r.id} className="border p-2 rounded">
                {r.user?.name || 'کاربر ناشناس'} → {r.questionnaire?.title}
              </li>
            ))}
          </ul>
        </div>

        {/* آخرین پرسشنامه‌ها */}
        <div>
          <h2 className="text-lg font-bold mb-2">آخرین پرسشنامه‌ها</h2>
          <ul className="space-y-2 text-sm">
            {latestQuestionnaires.map(q => (
              <li key={q.id} className="border p-2 rounded">
                {q.title}
              </li>
            ))}
          </ul>
        </div>

        {/* بخش خالی برای بعد */}
        <div>
          <h2 className="text-lg font-bold mb-2">بخش چهارم</h2>
          <div className="text-gray-500 text-sm border p-4 rounded">
            بعداً اضافه خواهد شد...
          </div>
        </div>
      </div>
    </div>
  )
}

function Card({ title, value, icon }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-600">{title}</div>
        <div className="text-xl font-bold">{value}</div>
      </div>
      <div className="text-3xl">{icon}</div>
    </div>
  )
}
