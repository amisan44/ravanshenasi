// components/admin/ServiceTypeAdminList.jsx
'use client';

import { useEffect, useState } from 'react';

export default function ServiceTypeAdminList() {
  const [types, setTypes] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(totalCount / pageSize);

  // برای ویرایش
  const [editing, setEditing] = useState(null);

  const fetchList = async () => {
    setLoading(true);
    const res = await fetch(`/api/admin/servicetypes?page=${page}&size=${pageSize}`);
    const { types, totalCount } = await res.json();
    setTypes(types);
    setTotalCount(totalCount);
    setLoading(false);
  };

  useEffect(() => { fetchList(); }, [page]);

  const handleDelete = async (id) => {
    if (!confirm('آیا مطمئن هستید حذف شود؟')) return;
    await fetch(`/api/admin/servicetypes/${id}`, { method: 'DELETE' });
    fetchList();
  };

  const openEdit = st => {
    setEditing({ ...st });
  };

  const submitEdit = async (e) => {
    e.preventDefault();
    const { id, name, inputType } = editing;

    const method = isNaN(Number(id)) || id === '' ? 'POST' : 'PATCH';
    const url = method === 'POST' ? `/api/admin/servicetypes` : `/api/admin/servicetypes/${id}`;

    const body = JSON.stringify({ id: +id, name, inputType });

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body
    });

    setEditing(null);
    fetchList();
  };


  if (loading) return <p className="text-center py-6">در حال بارگذاری...</p>;

  return (
    <>
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setEditing({ id: '', name: '', inputType: 'NONE' })}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          + نوع سرویس جدید
        </button>
      </div>

      <table className="min-w-full bg-white border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">#</th>
            <th className="border px-2 py-1">نام</th>
            <th className="border px-2 py-1">نوع ورودی</th>
            <th className="border px-2 py-1">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {types.length === 0
            ? (
              <tr>
                <td colSpan="4" className="border py-4 text-center text-gray-500">
                  هیچ موردی یافت نشد.
                </td>
              </tr>
            )
            : types.map(t => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="border px-2 py-1 text-center">{t.id}</td>
                <td className="border px-2 py-1">{t.name}</td>
                <td className="border px-2 py-1 text-center">{t.inputType}</td>
                <td className="border px-2 py-1 text-center space-x-1">
                  <button
                    onClick={() => openEdit(t)}
                    className="px-2 py-1 bg-yellow-400 text-white rounded"
                  >ویرایش</button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                  >حذف</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>

      {/* صفحه‌بندی */}
      <div className="flex justify-center items-center space-x-2 mt-4">
        <button
          onClick={() => setPage(p => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >قبلی</button>
        <span>صفحه {page} از {totalPages}</span>
        <button
          onClick={() => setPage(p => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >بعدی</button>
      </div>

      {/* مودال ویرایش */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <form
            onSubmit={submitEdit}
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
          >
            <h2 className="text-xl font-bold mb-4">
              ویرایش نوع سرویس #{editing.id}
            </h2>

            <div className="mb-3">
              <label className="block mb-1">شناسه (ID)</label>
              <input
                type="number"
                value={editing.id}
                onChange={e => setEditing(s => ({ ...s, id: e.target.value }))}
                className="w-full p-2 border rounded"
                required
              />
              <label className="block mb-1">نام</label>
              <input
                value={editing.name}
                onChange={e => setEditing(s => ({ ...s, name: e.target.value }))}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-3">
              <label className="block mb-1">نوع ورودی</label>
              <select
                value={editing.inputType}
                onChange={e => setEditing(s => ({ ...s, inputType: e.target.value }))}
                className="w-full p-2 border rounded"
              >
                <option value="NONE">NONE</option>
                <option value="IP">IP</option>
                <option value="DOMAIN">DOMAIN</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 bg-gray-300 rounded"
              >انصراف</button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >ذخیره</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
