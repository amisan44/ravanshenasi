// app/user/orders/[id]/OrderDetailsClient.js
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';

// کامپوننت برای نمایش اطلاعات محرمانه سفارش
function SecretNote({ orderId }) {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [noteHtml, setNoteHtml] = useState(null);

  const handleLoadNote = async () => {
    setLoading(true);
  
    try {
      const res = await fetch(`/api/user/order-notes?orderId=${orderId}`);
  
      if (!res.ok) {
        const errorData = await res.json().catch(() => null); // احتمال خالی بودن
        console.error('خطا از سمت سرور:', res.status, errorData);
        return;
      }
  
      const data = await res.json();
  
      if (data.note?.content) {
        setNoteHtml(data.note.content);
        setVisible(true);
      }
    } catch (err) {
      console.error('خطای کلاینت:', err);
    } finally {
      setLoading(false);
    }
  };
  

  if (visible && noteHtml) {
    return (
      <div className="mt-6 border p-4 rounded border-gray-300">
        <h3 className="font-semibold mb-2 text-[13px] text-center">اطلاعات محرمانه سفارش</h3>
        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: noteHtml }}
        />
      </div>
    );
  }

  return (
    <div className="mt-4 text-center">
      <button
        onClick={handleLoadNote}
        disabled={loading}
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-[13px]"
      >
        {loading ? 'در حال بارگذاری...' : 'نمایش اطلاعات محرمانه سفارش'}
      </button>
    </div>
  );
}

// تابع اصلی صفحه (حالا یک Client Component است)
export default function OrderDetailsClient({ initialOrder }) {
  const order = JSON.parse(initialOrder); // داده‌های ارسالی از Server Component

  const { serviceType, serviceDetails } = order;
  const isDomainType = serviceType.inputType === 'DOMAIN';

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-[18px] font-bold mb-4">جزئیات سفارش #{order.id}</h1>

      <div className="mb-6 space-y-1 text-[13px]">
        <p><strong>سرویس:</strong> {serviceType.name}</p>
        <p><strong>تاریخ ثبت:</strong> {format(new Date(order.createdAt), 'yyyy/MM/dd')}</p>
        <p><strong>وضعیت:</strong> {order.status}</p>
        <p><strong>دوره:</strong> {order.period} ماه</p>
        <p><strong>جمع کل:</strong> {order.price.toLocaleString()} تومان</p>
      </div>

      <h2 className="text-[15px] font-semibold mb-2">جزئیات سرویس</h2>
      <table className="w-full table-auto border-collapse mb-6 text-[12px] text-center">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2 border-gray-400">عنوان</th>
            {isDomainType && <th className="border px-4 py-2 border-gray-400">دامنه</th>}
            <th className="border px-4 py-2 border-gray-400">قیمت (تومان)</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(serviceDetails) && serviceDetails.map((item, idx) => (
            <tr key={idx}>
              <td className="border px-4 py-2 border-gray-400">{item.title || '-'}</td>
              {isDomainType && (
                <td className="border px-4 py-2 border-gray-400">{item.domain || '-'}</td>
              )}
              <td className="border px-4 py-2 border-gray-400">
                {item.price?.toLocaleString() || '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* دکمه و بخش اطلاعات محرمانه */}
      <SecretNote orderId={order.id} />

<div className="text-left">
      <Link
        href="/user/orders"
        className="inline-block mt-6 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 text-[13px]"
      >
        بازگشت
      </Link>
      </div>
    </div>
  );
}