'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import LogoutButton from '@/components/LogoutButton';

export default function DashboardClient({ user }) {

  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    ordersCount: 0,
    invoicesCount: 0,
    ticketsCount: 0,
    serviceStats: []
  });

  const serviceTypeIcons = {
    "دامنه": "language",
    "هاست لینوکس معمولی ایران": "host",
    "هاست لینوکس معمولی خارج": "host",
    "هاست وردپرس ایران": "host",
    "هاست وردپرس خارج از ایران": "host",
    "هاست اختصاصی ایران": "host",
    "هاست اختصاصی خارج از ایران": "host",

    "سرور مجازی ایران": "dns",
    "سرور مجازی خارج از ایران": "dns",
    "سرور اختصاصی ایران": "dns",
    "سرور اختصاصی خارج از ایران": "dns",
    "خدمات مدیریت سرور": "database_upload",
    "نمایندگی هاست لینوکس ایران": "bring_your_own_ip",
    "نمایندگی هاست لینوکس خارج از ایران": "bring_your_own_ip",
    // آیکن پیش‌فرض:
    default: "deployed_code"
  };

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  useEffect(() => {
    const fetchStats = async () => {
      const res = await fetch('/api/user/dashboard');
      const data = await res.json();
      setStats(data);
    };
    fetchStats();
  }, []);

  if (status === 'loading') {
    return <div className="text-center mt-10">در حال بارگذاری...</div>;
  }

  return (
    <>
      {/* بخش کارت‌های آماری */}
      <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* سفارشات */}
          <DashboardCard
            title="تعداد سفارشات"
            value={stats.ordersCount}
            icon="shopping_cart"
            href="/user/orders"
          />
          {/* فاکتورها */}
          <DashboardCard
            title="تعداد فاکتورها"
            value={stats.invoicesCount}
            icon="receipt_long"
            href="/user/invoices"
          />
          {/* تیکت‌ها */}
          <DashboardCard
            title="تعداد تیکت‌ها"
            value={stats.ticketsCount}
            icon="contact_support"
            href="/user/tickets"
          />
        </div>

        {/* بخش آمار بر اساس نوع سرویس */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.serviceStats.map(service => {
            const icon = serviceTypeIcons[service.name] || serviceTypeIcons.default;
            return (
              <DashboardCard
                key={service.id}
                title={`${service.name}`}
                value={`${service.count} سفارش`}
                icon={icon}
                titlecards={'dashboard-client-cards-title'}
                href="/user/orders"
              />
            );
          })}

        </div>
      </div>


      <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-2 gap-3 sm:gap-6">

          {/* اطلاعات حساب */}
          <div className="mt-10 p-6 bg-white rounded shadow">

            <h1 className="text-[15px] mb-4">داشبورد کاربر</h1>
            <div className="space-y-2 text-[12px]">
              <p>نام کاربری: {session.user.name}</p>
              <p>ایمیل: {session.user.email}</p>
              <p>نقش: {session.user.role}</p>
              <p>اطلاعات پروفایل: {user?.profile?.bio || 'هنوز تکمیل نشده'}</p>
              <LogoutButton />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function DashboardCard({ title, value, icon, titlecards, href }) {
  return (
    <div className="flex flex-col bg-white border border-gray-200 shadow rounded-xl">
      <div className="p-4 md:p-5 flex justify-between gap-x-3">
        <div>
          <p className={titlecards}>{title}</p>
          <h3 className="dashboard-client-cards-counter">{value}</h3>
        </div>
        <div className="shrink-0 flex justify-center items-center size-11 bg-blue-600 text-white rounded-full">
          <span className="material-symbols-outlined">{icon}</span>

        </div>
      </div>
    </div>
  );
}
