// components/admin/DomainsAdminList.jsx
'use client';

import { useEffect, useState } from 'react';

export default function DomainsAdminList() {
  const [domains, setDomains]       = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage]             = useState(1);
  const [size, setSize]             = useState(20);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState(null);

  const [editing, setEditing]       = useState(null); // id در حال ویرایش
  const [form, setForm]             = useState({ name: '', year:0, price:0, response: '' });

  // برای افزودن رکورد جدید:
  const [showAddForm, setShowAddForm] = useState(false);
  const [newForm, setNewForm]         = useState({ name: '', year:0, price:0, response: '' });

  useEffect(() => { fetchDomains() }, [page, size]);

  async function fetchDomains() {
    setLoading(true); setError(null);
    try {
      const res  = await fetch(`/api/admin/domains?page=${page}&size=${size}`);
      const text = await res.text();
      const data = text ? JSON.parse(text) : { domains: [], totalCount: 0 };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setDomains(data.domains);
      setTotalCount(data.totalCount);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally { setLoading(false) }
  }

  // ویرایش
  function startEdit(d) {
    setEditing(d.id);
    setForm({ name: d.name, year: d.year, price: d.price, response: d.response });
  }
  function cancelEdit() {
    setEditing(null);
    setForm({ name: '', year:0, price:0, response: '' });
  }
  async function saveEdit(id) {
    try {
      const res  = await fetch(`/api/admin/domains/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      fetchDomains();
      cancelEdit();
    } catch (err) {
      alert(err.message);
    }
  }
  async function deleteDomain(id) {
    if (!confirm('آیا مطمئن هستید؟')) return;
    try {
      const res  = await fetch(`/api/admin/domains/${id}`, { method: 'DELETE' });
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      fetchDomains();
    } catch (err) {
      alert(err.message);
    }
  }

  // افزودن دامنه جدید
  async function createDomain() {
    // اعتبارسنجی ساده
    const { name, year, price, response } = newForm;
    if (!name || !year || !price || !response) {
      alert('همه فیلدها را پر کنید.');
      return;
    }
    try {
      const res  = await fetch(`/api/admin/domains`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newForm)
      });
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      // ریفرش لیست و بستن فرم
      fetchDomains();
      setShowAddForm(false);
      setNewForm({ name: '', year:0, price:0, response: '' });
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) return <p>در حال بارگذاری...</p>;
  if (error)   return <p className="text-red-500">خطا: {error}</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">مدیریت دامنه‌ها</h1>

      {/* دکمه اضافه کردن */}
      <button
        onClick={() => setShowAddForm(v => !v)}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {showAddForm ? 'لغو' : 'افزودن دامنه جدید'}
      </button>

      {/* فرم افزودن دامنه جدید */}
      {showAddForm && (
        <div className="mb-6 p-4 border rounded bg-gray-50">
          <h2 className="font-semibold mb-2">افزودن دامنه جدید</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              placeholder="نام (مثلاً com)"
              value={newForm.name}
              onChange={e => setNewForm(f => ({ ...f, name: e.target.value }))}
              className="p-2 border rounded"
            />
            <input
              type="number"
              placeholder="سال"
              value={newForm.year}
              onChange={e => setNewForm(f => ({ ...f, year: +e.target.value }))}
              className="p-2 border rounded"
            />
            <input
              type="number"
              placeholder="قیمت"
              value={newForm.price}
              onChange={e => setNewForm(f => ({ ...f, price: +e.target.value }))}
              className="p-2 border rounded"
            />
            <input
              placeholder="Response"
              value={newForm.response}
              onChange={e => setNewForm(f => ({ ...f, response: e.target.value }))}
              className="p-2 border rounded"
            />
          </div>
          <button
            onClick={createDomain}
            className="mt-3 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            ذخیره
          </button>
        </div>
      )}

      {/* جدول */}
      <table className="w-full table-auto border-collapse mb-4">
        <thead>
          <tr className="bg-gray-100">
            {['ID','نام','سال','قیمت','Response'].map(h => (
              <th key={h} className="border px-4 py-2">{h}</th>
            ))}
            <th className="border px-4 py-2">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {domains.map(d => (
            <tr key={d.id}>
              <td className="border px-2 py-1">{d.id}</td>

              {editing === d.id ? (
                <>
                  <td className="border px-2 py-1">
                    <input
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border px-2 py-1">
                    <input
                      type="number"
                      value={form.year}
                      onChange={e => setForm(f => ({ ...f, year: +e.target.value }))}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border px-2 py-1">
                    <input
                      type="number"
                      value={form.price}
                      onChange={e => setForm(f => ({ ...f, price: +e.target.value }))}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                  <td className="border px-2 py-1">
                    <input
                      value={form.response}
                      onChange={e => setForm(f => ({ ...f, response: e.target.value }))}
                      className="w-full p-1 border rounded"
                    />
                  </td>
                </>
              ) : (
                <>
                  <td className="border px-2 py-1">{d.name}</td>
                  <td className="border px-2 py-1">{d.year}</td>
                  <td className="border px-2 py-1">{d.price.toLocaleString()}</td>
                  <td className="border px-2 py-1">{d.response}</td>
                </>
              )}

              <td className="border px-2 py-1 space-x-2">
                {editing === d.id ? (
                  <>
                    <button onClick={() => saveEdit(d.id)} className="px-2 py-1 bg-green-500 text-white rounded">ذخیره</button>
                    <button onClick={cancelEdit} className="px-2 py-1 bg-gray-300 rounded">لغو</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(d)} className="px-2 py-1 bg-yellow-500 text-white rounded">ویرایش</button>
                    <button onClick={() => deleteDomain(d.id)} className="px-2 py-1 bg-red-500 text-white rounded">حذف</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* صفحه‌بندی */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setPage(p => Math.max(1, p-1))}
          disabled={page===1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >قبلی</button>
        <span>صفحه {page} از {Math.ceil(totalCount/size)}</span>
        <button
          onClick={() => setPage(p => p+1)}
          disabled={page*size>=totalCount}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >بعدی</button>
      </div>
    </div>
  );
}
