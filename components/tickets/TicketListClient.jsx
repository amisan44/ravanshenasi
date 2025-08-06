// components/tickets/TicketListClient.jsx
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

export default function TicketListClient({ initialTickets }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [tickets, setTickets] = useState(initialTickets);
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '');

  // هر بار که query یا status تغییر کرد، URL را هم به‌روز می‌کنیم:
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (statusFilter) params.set('status', statusFilter);
    router.replace(`/user/tickets?${params.toString()}`, { scroll: false });
  }, [query, statusFilter, router]);

  // فیلتر کردن آرایه در کلاینت
  const filtered = initialTickets.filter(t => {
    const matchesQuery = t.title.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter ? t.status === statusFilter : true;
    return matchesQuery && matchesStatus;
  });

  return (
    <>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="جستجو بر اساس عنوان"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="border p-2 rounded flex-1 text-[12px] border-gray-300"
        />
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="border p-2 rounded text-[12px] border-gray-300"
        >
          <option value="">همه وضعیت‌ها</option>
          <option value="open">باز</option>
          <option value="closed">بسته</option>
          {/* هر وضعیت دیگری که دارید */}
        </select>
      </div>

      <table className="w-full table-auto border-collapse data-table">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2 text-[12px] border-gray-400">شماره</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">عنوان</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">وضعیت</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">تاریخ</th>
            <th className="border px-4 py-2 text-[12px] border-gray-400">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(ticket => (
            <tr key={ticket.id}>
              <td className="border px-4 py-2 text-[12px] border-gray-400 text-center">{ticket.id}</td>
              <td className="border px-4 py-2 text-[12px] border-gray-400">{ticket.title}</td>
              <td className="border px-4 py-2 text-[12px] border-gray-400 text-center">{ticket.status}</td>
              <td className="border px-4 py-2 text-[12px] border-gray-400 text-center">
                {new Date(ticket.createdAt).toLocaleDateString()}
              </td>
              <td className="border px-4 py-2 text-[12px] border-gray-400 text-center">
                <a
                  href={`/user/tickets/${ticket.id}`}
                  className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-[10px]"
                >
                  مشاهده
                </a>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={5} className="border px-4 py-2 text-[12px] border-gray-400">
                هیچ تیکتی یافت نشد.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
