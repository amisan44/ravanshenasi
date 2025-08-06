'use client';

import { useState, useMemo } from 'react';

export default function AdminTicketList({ tickets }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [allTickets, setAllTickets] = useState(tickets);

  const filteredTickets = useMemo(() => {
    return allTickets.filter(ticket => {
      const matchesStatus = statusFilter ? ticket.status === statusFilter : true;
      const matchesSearch = ticket.title.toLowerCase().includes(search.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [search, statusFilter, allTickets]);

  const updateStatus = async (id, newStatus) => {
    const res = await fetch(`/api/admin/tickets/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });

    if (res.ok) {
      const updated = await res.json();
      setAllTickets(prev =>
        prev.map(t => (t.id === id ? { ...t, status: updated.status } : t))
      );
    } else {
      alert('خطا در بروزرسانی وضعیت');
    }
  };

  const deleteTicket = async (id) => {
    if (!confirm('آیا از حذف تیکت مطمئن هستید؟')) return;

    const res = await fetch(`/api/admin/tickets/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setAllTickets(prev => prev.filter(t => t.id !== id));
    } else {
      alert('خطا در حذف تیکت');
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="جستجو در عنوان تیکت..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full sm:w-1/2"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">همه وضعیت‌ها</option>
          <option value="open">باز</option>
          <option value="pending">در حال بررسی</option>
          <option value="closed">بسته</option>
        </select>
      </div>

      {filteredTickets.length === 0 ? (
        <p>موردی یافت نشد.</p>
      ) : (
        <table className="w-full border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">شماره</th>
              <th className="p-2 border">کاربر</th>
              <th className="p-2 border">عنوان</th>
              <th className="p-2 border">وضعیت</th>
              <th className="p-2 border">تاریخ</th>
              <th className="p-2 border">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map(ticket => (
              <tr key={ticket.id}>
                <td className="p-2 border text-center">{ticket.id}</td>
                <td className="p-2 border">{ticket.user?.name || '---'}</td>
                <td className="p-2 border">{ticket.title}</td>
                <td className="p-2 border text-center">
                  <select
                    value={ticket.status}
                    onChange={e => updateStatus(ticket.id, e.target.value)}
                    className="border p-1 rounded"
                  >
                    <option value="open">باز</option>
                    <option value="pending">در حال بررسی</option>
                    <option value="closed">بسته</option>
                  </select>
                </td>
                <td className="p-2 border text-center">
                  {new Date(ticket.createdAt).toLocaleDateString()}
                </td>
                <td className="p-2 border text-center space-x-2">
                  <a
                    href={`/admin/tickets/${ticket.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    مشاهده
                  </a>
                  <button
                    onClick={() => deleteTicket(ticket.id)}
                    className="text-red-600 hover:underline"
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
