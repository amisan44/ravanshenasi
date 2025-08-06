'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { useRouter, useSearchParams, useParams } from 'next/navigation';

export default function InvoiceDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const invoiceId = params.id;
  const payNow = searchParams.get('pay') === 'true';

  const [invoice, setInvoice] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInvoice() {
      try {
        const res = await fetch(`/api/user/invoices/${invoiceId}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setInvoice(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchInvoice();
  }, [invoiceId]);

  useEffect(() => {
    if (invoice && payNow && invoice.status === 'unpaid') {
      router.push(`/payments/${invoice.id}`);
    }
  }, [invoice, payNow, router]);

  if (loading) return <p className="p-4">در حال بارگذاری...</p>;
  if (error) return <p className="text-red-500 p-4">خطا: {error}</p>;

  const totalPrice = invoice.description.reduce((sum, item) => sum + (item.price || 0), 0);
  
const getTypeLabel = (invoice) => {
  switch (invoice.subscriptionType) {
    case 'MONTHLY':
      return 'ماهانه';
    case 'QUARTERLY':
      return 'سه ماهه';
    case 'SEMIANNUAL':
      return 'شش‌ماهه';
    case 'YEARLY':
      return 'سالانه';
    default:
      return '';
  }
};
const finalPrice = (invoice, totalPrice) => {
  const multiplierMap = {
    MONTHLY: 1,
    QUARTERLY: 3,
    SEMIANNUAL: 6,
    YEARLY: 12,
  };

  const multiplier = multiplierMap[invoice.subscriptionType];

  if (typeof multiplier === 'number' && typeof totalPrice === 'number') {
    return totalPrice * multiplier;
  }

  return 0; // یا null / undefined بسته به نیاز
};

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">فاکتور #{invoice.id}</h1>
        <div className="text-right">
          <p>تاریخ صدور: {format(new Date(invoice.startDate), 'yyyy/MM/dd')}</p>
          <p>سررسید: {format(new Date(invoice.dueDate), 'yyyy/MM/dd')}</p>
           <p>دوره پرداخت: {getTypeLabel(invoice)}</p>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">سرویس: {invoice.serviceType.name}</h2>
        <table className="w-full table-auto border-collapse mb-4">
          <thead>
            <tr>
              <th className="border px-4 py-2">نام سرویس</th>
              <th className="border px-4 py-2">نوع سرویس</th>
              <th className="border px-4 py-2">توضیحات</th>
              <th className="border px-4 py-2">قیمت (تومان)</th>
            </tr>
          </thead>
          <tbody>
            {invoice.description.map((item, idx) => (
              <tr key={idx}>
                <td className="border px-4 py-2">{invoice.serviceType.name}</td>
                <td className="border px-4 py-2">{item.title}</td>
                <td className="border px-4 py-2">{item.domain}</td>
                <td className="border px-4 py-2 text-left">{item.price.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-right font-semibold">جمع کل: {finalPrice(invoice, totalPrice)} تومان</p>
      </div>

      <div className="flex gap-4 mt-6">
        {invoice.status === 'unpaid' && (
          <Link href={`/invoices/${invoice.id}?pay=true`} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            پرداخت آنلاین
          </Link>
        )}
        <button onClick={() => window.print()} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          پرینت
        </button>
        <button onClick={() => window.print()} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
          خروجی PDF
        </button>
      </div>
    </div>
  );
}