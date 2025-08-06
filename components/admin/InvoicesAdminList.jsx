// components/admin/InvoicesAdminList.jsx
'use client';

import { useEffect, useState } from 'react';

export default function InvoicesAdminList() {
  const [invoices, setInvoices] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(totalCount / pageSize);

  const [editing, setEditing] = useState(null);

  const getPersianSubscriptionType = (type) => { /* ... (همان تابع قبلی) ... */
    switch (type) {
      case 'MONTHLY': return 'ماهانه';
      case 'QUARTERLY': return 'سه‌ماهه';
      case 'SEMIANNUAL': return 'شش‌ماهه';
      case 'YEARLY': return 'سالانه';
      default: return type;
    }
  };

  const getPersianStatus = (type) => {
    switch (type) {
      case 'unpaid':
        return 'پرداخت نشده';
      case 'paid':
        return 'پرداخت شده';
      default:
        return type;
    }
  };

  const fetchInvoices = async () => {
    setLoading(true);
    // شامل کردن nextInvoice در include برای نمایش
    const res = await fetch(`/api/admin/invoices?page=${page}&size=${pageSize}`);
    const { invoices, totalCount } = await res.json();
    setInvoices(invoices);
    setTotalCount(totalCount);
    setLoading(false);
  };

  useEffect(() => { fetchInvoices(); }, [page]);

  const handleDelete = async (id) => {
    if (window.confirm('آیا از حذف این فاکتور مطمئن هستید؟')) {
      await fetch(`/api/admin/invoices/${id}`, { method: 'DELETE' });
      fetchInvoices();
    }
  };

  const openEdit = inv => {
    // برای نمایش nextInvoiceId به صورت عدد یا null
    setEditing({
      ...inv,
      description: JSON.stringify(inv.description, null, 2),
      nextInvoiceId: inv.nextInvoiceId === null ? '' : inv.nextInvoiceId // برای نمایش خالی بجای null در input
    });
  };

  const submitEdit = async (e) => {
    e.preventDefault();
    const { id, description, nextInvoiceId, ...rest } = editing;
    await fetch(`/api/admin/invoices/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...rest,
        description: JSON.parse(description),
        nextInvoiceId: nextInvoiceId === '' ? null : +nextInvoiceId // تبدیل رشته خالی به null یا عدد
      }),
    });
    setEditing(null);
    fetchInvoices();
  };

  if (loading) {
    return <p className="text-center py-6">در حال بارگذاری...</p>;
  }

  return (
    <>
      <table className="min-w-full bg-white border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">#</th>
            <th className="border px-2 py-1">کاربر</th>
            <th className="border px-2 py-1">سرویس</th>
            <th className="border px-2 py-1">توضیحات</th>
            <th className="border px-2 py-1">تاریخ صدور</th>
            <th className="border px-2 py-1">سررسید</th>
            <th className="border px-2 py-1">دوره</th>
            <th className="border px-2 py-1">نوع اشتراک</th>
            <th className="border px-2 py-1">وضعیت پرداخت</th>
            <th className="border px-2 py-1">فاکتور بعدی (ID)</th>{/* ستون جدید */}
            <th className="border px-2 py-1">عملیات</th>
          </tr>
        </thead>
        <tbody>
          {invoices.length === 0 ? (
            <tr>
              <td colSpan="10" className="border px-4 py-3 text-center text-gray-500">
                هیچ فاکتوری یافت نشد.
              </td>
            </tr>
          ) : invoices.map(inv => (
            <tr key={inv.id} className="hover:bg-gray-50">
              <td className="border px-2 py-1 text-center">{inv.id}</td>
              <td className="border px-2 py-1">{inv.user?.name || '—'}</td>
              <td className="border px-2 py-1">{inv.serviceType?.name || '—'}</td>
              <td className="border px-2 py-1">
                {typeof inv.description === 'object'
                ? JSON.stringify(inv.description)
                  : inv.description}
              </td>
              <td className="border px-2 py-1 text-center">
                {new Date(inv.startDate).toLocaleDateString('fa-IR')}
              </td>
              <td className="border px-2 py-1 text-center">
                {new Date(inv.dueDate).toLocaleDateString('fa-IR')}
              </td>
              <td className="border px-2 py-1 text-center">{inv.period}</td>
              <td className="border px-2 py-1 text-center">
                {getPersianSubscriptionType(inv.subscriptionType)}
              </td>
              <td className="border px-2 py-1 text-center">
                {getPersianStatus(inv.status)}
              </td>
              <td className="border px-2 py-1 text-center">
                {inv.nextInvoiceId || '—'} {/* نمایش nextInvoiceId */}
              </td>
              <td className="border px-2 py-1 text-center space-x-1">
                <button
                  onClick={() => openEdit(inv)}
                  className="px-2 py-1 bg-yellow-400 text-white rounded"
                >ویرایش</button>
                <button
                  onClick={() => handleDelete(inv.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >حذف</button>
              </td>
            </tr>
          ))}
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
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg"
          >
            <h2 className="text-xl font-bold mb-4">ویرایش فاکتور #{editing.id}</h2>
            {[
              ['userId', 'ID کاربر'],
              ['serviceTypeId', 'ID سرویس'],
              ['startDate', 'تاریخ صدور'],
              ['dueDate', 'تاریخ سررسید'],
              ['period', 'دوره'],
              ['subscriptionType', 'نوع اشتراک'],
              ['payment', 'نوع پرداخت'],
              ['status', 'وضعیت پرداخت'],
              ['nextInvoiceId', 'ID فاکتور بعدی'], // فیلد جدید در مودال ویرایش
            ].map(([field, label]) => (
              <div key={field} className="mb-3">
                <label className="block mb-1">{label}</label>
                {field === 'subscriptionType' ? (
                  <select
                    value={editing[field]}
                    onChange={e => setEditing(s => ({ ...s, [field]: e.target.value }))}
                    className="w-full p-2 border rounded"
                  >
                    <option value="MONTHLY">ماهانه</option>
                    <option value="QUARTERLY">سه‌ماهه</option>
                    <option value="SEMIANNUAL">شش‌ماهه</option>
                    <option value="YEARLY">سالانه</option>
                  </select>
                ) : field === 'status' ? (
                  <select
                    value={editing[field]}
                    onChange={e => setEditing(s => ({ ...s, [field]: e.target.value }))}
                    className="w-full p-2 border rounded"
                  >
                    <option value="unpaid">پرداخت نشده</option>
                    <option value="paid">پرداخت شده</option>
                  </select>
                ) : (
                  <input
                    type={['period', 'userId', 'serviceTypeId', 'nextInvoiceId'].includes(field) ? 'number' : 'text'} // nextInvoiceId هم از نوع number است
                    value={editing[field]}
                    onChange={e => setEditing(s => ({
                      ...s,
                      [field]: ['period', 'userId', 'serviceTypeId', 'nextInvoiceId'].includes(field)
                        ? (e.target.value === '' ? null : +e.target.value) // تبدیل رشته خالی به null
                        : e.target.value
                    }))}
                    className="w-full p-2 border rounded"
                  />
                )}
              </div>
            ))}
            {/* توضیحات JSON */}
            <div className="mb-3">
              <label className="block mb-1">description (JSON)</label>
              <textarea
                rows={4}
                value={editing.description}
                onChange={e => setEditing(s => ({ ...s, description: e.target.value }))}
                className="w-full p-2 border rounded font-mono text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                ذخیرهٔ تغییرات
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}