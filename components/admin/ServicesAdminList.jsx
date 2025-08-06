'use client';

import { useEffect, useState } from 'react';

export default function ServicesAdminList() {
  const [services, setServices]       = useState([])
  const [serviceTypes, setServiceTypes] = useState([])
  const [totalCount, setTotalCount]   = useState(0)
  const [page, setPage]               = useState(1)
  const pageSize                      = 10
  const totalPages                    = Math.ceil(totalCount / pageSize)

  // مودال ویرایش
  const [editing, setEditing]         = useState(null)

  // ۱) بارگذاری سرویس‌تایپ‌ها
  useEffect(() => {
    fetch('/api/admin/servicetypes?page=1&size=100')
      .then(r => r.json())
      .then(data => setServiceTypes(data.types || []))
      .catch(console.error)
  }, [])

  // ۲) بارگذاری سرویس‌ها
  const fetchServices = async () => {
    const res = await fetch(`/api/admin/services?page=${page}&size=${pageSize}`)
    const json = await res.json()
    setServices(json.services || [])
    setTotalCount(json.totalCount || 0)
  }
  useEffect(() => {
  const load = async () => {
    await fetchServices()
  }
  load()
}, [page])


  // حذف
  const handleDelete = async id => {
    if (!confirm('آیا مطمئن هستید؟')) return
    await fetch(`/api/admin/services/${id}`, { method: 'DELETE' })
    fetchServices()
  }

  // باز کردن مودال
  const openEdit = srv => {
    setEditing({
      ...srv,
      sortOrder:     srv.sortOrder ?? 0,
      serviceTypeId: srv.serviceTypeId,
      description:   srv.description ?? '',
    })
  }

  // ارسال ویرایش
  const submitEdit = async e => {
    e.preventDefault()
    const { id, title, description, price, serviceTypeId, sortOrder } = editing
    const payload = { title, description, price, serviceTypeId, sortOrder }
  
    if (id) {
      // ویرایش
      await fetch(`/api/admin/services/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    } else {
      // افزودن
      await fetch(`/api/admin/services`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    }
  
    setEditing(null)
    fetchServices()
  }
  

  if (!services) return <p>در حال بارگذاری...</p>

  return (
    <>
    <div className="flex justify-end mb-3">
  <button
    onClick={() => openEdit({ title: '', description: '', price: 0, serviceTypeId: '', sortOrder: 0 })}
    className="px-4 py-2 bg-green-600 text-white rounded"
  >
    + سرویس جدید
  </button>
</div>

      <table className="min-w-full bg-white border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">#</th>
            <th className="border px-2 py-1">عنوان</th>
            <th className="border px-2 py-1">توضیحات</th>
            <th className="border px-2 py-1">قیمت</th>
            <th className="border px-2 py-1">نوع سرویس</th>
            <th className="border px-2 py-1">ترتیب</th>
            <th className="border px-2 py-1">ایجاد</th>
            <th className="border px-2 py-1">بروزرسانی</th>
            <th className="border px-2 py-1">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {services.map(srv => (
            <tr key={srv.id} className="hover:bg-gray-50">
              <td className="border px-2 py-1 text-center">{srv.id}</td>
              <td className="border px-2 py-1">{srv.title}</td>
              <td className="border px-2 py-1">{srv.description}</td>
              <td className="border px-2 py-1 text-center">{srv.price.toLocaleString()}</td>
              <td className="border px-2 py-1">{srv.serviceType?.name}</td>
              <td className="border px-2 py-1 text-center">{srv.sortOrder}</td>
              <td className="border px-2 py-1">{new Date(srv.created_at).toLocaleDateString()}</td>
              <td className="border px-2 py-1">{new Date(srv.updated_at).toLocaleDateString()}</td>
              <td className="border px-2 py-1 text-center space-x-1">
                <button onClick={() => openEdit(srv)} className="px-2 py-1 bg-yellow-400 text-white rounded">ویرایش</button>
                <button onClick={() => handleDelete(srv.id)} className="px-2 py-1 bg-red-500 text-white rounded">حذف</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* صفحه‌بندی */}
      <div className="flex justify-center items-center mt-4 space-x-2">
        <button onClick={() => setPage(p => Math.max(p - 1, 1))} disabled={page === 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">قبلی</button>
        <span>صفحه {page} از {totalPages}</span>
        <button onClick={() => setPage(p => Math.min(p + 1, totalPages))} disabled={page === totalPages}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">بعدی</button>
      </div>

      {/* مودال ویرایش */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <form onSubmit={submitEdit}
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">ویرایش سرویس #{editing.id}</h2>

            <label className="block mb-1">عنوان</label>
            <input className="w-full p-2 border rounded mb-3"
              value={editing.title}
              onChange={e => setEditing(s => ({ ...s, title: e.target.value }))}
            />

            <label className="block mb-1">توضیحات</label>
            <textarea className="w-full p-2 border rounded mb-3" rows={3}
              value={editing.description}
              onChange={e => setEditing(s => ({ ...s, description: e.target.value }))}
            />

            <label className="block mb-1">قیمت</label>
            <input type="number" className="w-full p-2 border rounded mb-3"
              value={editing.price}
              onChange={e => setEditing(s => ({ ...s, price: +e.target.value }))}
            />

            <label className="block mb-1">نوع سرویس</label>
            <select className="w-full p-2 border rounded mb-3"
              value={editing.serviceTypeId}
              onChange={e => setEditing(s => ({ ...s, serviceTypeId: +e.target.value }))}>
              <option value="">-- انتخاب کنید --</option>
              {serviceTypes.map(st => (
                <option key={st.id} value={st.id}>{st.name}</option>
              ))}
            </select>

            <label className="block mb-1">ترتیب نمایش</label>
            <input type="number" className="w-full p-2 border rounded mb-4"
              value={editing.sortOrder}
              onChange={e => setEditing(s => ({ ...s, sortOrder: +e.target.value }))}
            />

            <div className="flex justify-end space-x-2">
              <button type="button" onClick={() => setEditing(null)}
                className="px-4 py-2 bg-gray-300 rounded">انصراف</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">ذخیره</button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
