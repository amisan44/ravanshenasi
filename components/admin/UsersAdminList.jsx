// components/admin/UsersAdminList.jsx
'use client';

import { useEffect, useState } from 'react';

export default function UsersAdminList() {
  const [users, setUsers]           = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading]       = useState(true);
  const [page, setPage]             = useState(1);
  const pageSize                    = 10;
  const totalPages                  = Math.ceil(totalCount / pageSize);

  // ویرایش
  const [editing, setEditing]       = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    const res = await fetch(
      `/api/admin/users?page=${page}&size=${pageSize}`
    );
    const { users, totalCount } = await res.json();
    setUsers(users);
    setTotalCount(totalCount);
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, [page]);

  const handleDelete = async (id) => {
    if (!confirm('آیا از حذف این کاربر مطمئن هستید؟')) return;
    await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
    fetchUsers();
  };

  const openEdit = usr => {
    setEditing({ ...usr });
  };

  const submitEdit = async (e) => {
    e.preventDefault();
    const { id, name, email, mobile, role } = editing;
    await fetch(`/api/admin/users/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, mobile, role })
    });
    setEditing(null);
    fetchUsers();
  };

  if (loading) return <p className="text-center py-6">در حال بارگذاری...</p>;

  return (
    <>
      <table className="min-w-full bg-white border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">#</th>
            <th className="border px-2 py-1">نام</th>
            <th className="border px-2 py-1">ایمیل</th>
            <th className="border px-2 py-1">موبایل</th>
            <th className="border px-2 py-1">نقش</th>
            <th className="border px-2 py-1">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0
            ? (
              <tr>
                <td colSpan="6" className="border py-4 text-center text-gray-500">
                  هیچ کاربری یافت نشد.
                </td>
              </tr>
            )
            : users.map(u => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="border px-2 py-1 text-center">{u.id}</td>
                <td className="border px-2 py-1">{u.name}</td>
                <td className="border px-2 py-1">{u.email}</td>
                <td className="border px-2 py-1">{u.mobile}</td>
                <td className="border px-2 py-1 text-center">{u.role}</td>
                <td className="border px-2 py-1 text-center space-x-1">
                  <button
                    onClick={() => openEdit(u)}
                    className="px-2 py-1 bg-yellow-400 text-white rounded"
                  >ویرایش</button>
                  <button
                    onClick={() => handleDelete(u.id)}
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
              ویرایش کاربر #{editing.id}
            </h2>

            <div className="mb-3">
              <label className="block mb-1">نام</label>
              <input
                value={editing.name}
                onChange={e => setEditing(s => ({ ...s, name: e.target.value }))}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-3">
              <label className="block mb-1">ایمیل</label>
              <input
                type="email"
                value={editing.email}
                onChange={e => setEditing(s => ({ ...s, email: e.target.value }))}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-3">
              <label className="block mb-1">موبایل</label>
              <input
                value={editing.mobile}
                onChange={e => setEditing(s => ({ ...s, mobile: e.target.value }))}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-3">
              <label className="block mb-1">نقش</label>
              <select
                value={editing.role}
                onChange={e => setEditing(s => ({ ...s, role: e.target.value }))}
                className="w-full p-2 border rounded"
              >
                <option value="user">کاربر</option>
                <option value="admin">ادمین</option>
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
