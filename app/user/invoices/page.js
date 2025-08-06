// app/user/invoices/page.js
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function InvoiceListPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [invoices, setInvoices] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!session) return;
    fetch('/api/user/invoices')
      .then(res => res.json())
      .then(data => setInvoices(data))
      .catch(err => setError(err.message));
  }, [session]);

  if (!session) return <p>لطفاً وارد شوید.</p>;
  if (error)   return <p className="text-red-500">خطا: {error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-[15px]">فاکتورهای من</h1>
      <table className="w-full table-auto border-collapse data-table">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2 text-[12px] border-gray-400">شماره</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">تاریخ صدور</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">سررسید</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">مبلغ</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">نام سرویس</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">دامنه مرتبط</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">وضعیت</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map(inv => {
            // نام سرویس
            const serviceName = inv.serviceType?.name || '';

            // دامنه فقط اگر inputType برابر DOMAIN باشد
            const isDomainType = inv.serviceType?.inputType === 'DOMAIN';
            const domainValue =
              isDomainType &&
              Array.isArray(inv.description) &&
              inv.description[0]?.domain
                ? inv.description[0].domain
                : '';

            // جمع مبلغ
            const total = inv.description
              .reduce((sum, d) => sum + (d.price || 0), 0)
              .toLocaleString();

            return (
              <tr key={inv.id}>
                <td className="border px-4 py-2 text-center text-[12px] border-gray-400">{inv.id}</td>
                <td className="border px-4 py-2 text-center text-[12px] border-gray-400">
                  {new Date(inv.startDate).toLocaleDateString()}
                </td>
                <td className="border px-4 py-2 text-center text-[12px] border-gray-400">
                  {new Date(inv.dueDate).toLocaleDateString()}
                </td>
                <td className="border px-4 py-2 text-center text-[12px] border-gray-400">{total}</td>
                <td className="border px-4 py-2 text-center text-[12px] border-gray-400">{serviceName}</td>
                <td className="border px-4 py-2 text-center text-[12px] border-gray-400">
                  {domainValue}
                </td>
                <td className="border px-4 py-2 text-center text-[12px] border-gray-400">{inv.status}</td>
                <td className="border px-4 py-2 text-center text-[12px] border-gray-400 space-x-2">
                 <div className="flex justify-center items-center gap-2">
                  <button
                    onClick={() => router.push(`/user/invoices/${inv.id}`)}
                    className="bg-blue-500 text-white px-2 py-1 rounded text-[10px]"
                  >
                    مشاهده
                  </button>
                  {inv.status === 'unpaid' && (
                    <button
                      onClick={() =>
                        router.push(`/user/invoices/${inv.id}?pay=true`)
                      }
                      className="bg-green-500 text-white px-2 py-1 rounded text-[10px]"
                    >
                      پرداخت
                    </button>
                   
                  )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
