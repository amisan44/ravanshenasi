// app/admin/orders/page.js
import OrdersAdminList from '@/components/admin/OrdersAdminList';
import Link from 'next/link';

export const metadata = {
  title: 'سفارش‌های ادمین',
  description: 'مدیریت سفارش‌ها',
};

export default function AdminOrdersPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">مدیریت سفارش‌ها</h1>
      <div className="text-left">
        <Link href="/admin/orders/notes" className="py-3 px-4 mb-5 inline-flex items-center gap-x-2 text-[12px]  rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-600 disabled:pointer-events-none">
        اضافه کردن اطلاعات سفارش
        </Link>
      </div>
      <OrdersAdminList />
    </div>
  );
}
