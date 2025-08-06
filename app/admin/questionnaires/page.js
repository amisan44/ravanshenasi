'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function QuestionnairePage() {
  const [list, setList] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [total, setTotal] = useState(0)

  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    title: '',
    slug: '',
    description: '',
    categoryId: '',
    imageUrl: '',
    isPaid: false,
    price: ''
  })
  const [file, setFile] = useState(null)

  const load = async () => {
    const res = await fetch(
      `/api/admin/questionnaires?search=${encodeURIComponent(search)}&page=${page}&pageSize=${pageSize}`
    )
    const json = await res.json()
    if (json.data) {
      setList(json.data)
      setTotal(json.total)
    }
  }

  useEffect(() => {
    load()
    fetch('/api/admin/categories')
      .then((r) => r.json())
      .then((j) => setCategories(j.data || []))
  }, [search, page])

  const deleteQ = async (id) => {
    if (!confirm('آیا مطمئن هستید؟')) return
    await fetch(`/api/admin/questionnaires/${id}`, { method: 'DELETE' })
    load()
  }

  const startEdit = (q) => {
    setEditingId(q.id)
    setForm({
      title: q.title,
      slug: q.slug,
      description: q.description || '',
      categoryId: q.categoryId || '',
      imageUrl: q.imageUrl || '',
      isPaid: q.isPaid || false,
      price: q.price ?? ''
    })
    setFile(null)
  }

  const uploadImage = async (file) => {
    const fm = new FormData()
    fm.append('image', file)
    const r = await fetch('/api/admin/questionnaires/upload', { method: 'POST', body: fm })
    const j = await r.json()
    return j.data.imageUrl
  }

  const saveEdit = async () => {
    let imageUrl = form.imageUrl
    if (file) imageUrl = await uploadImage(file)
    await fetch(`/api/admin/questionnaires/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, imageUrl, price: parseFloat(form.price) })
    })
    setEditingId(null)
    setFile(null)
    load()
  }

  const totalPages = Math.ceil(total / pageSize)

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">مدیریت پرسشنامه‌ها</h1>

      <div className="flex gap-2 items-center">
        <input
          placeholder="جستجو..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          className="border p-2 rounded flex-1"
        />
        <Link
          href="/admin/questionnaires/new"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + جدید
        </Link>
      </div>

      <ul className="space-y-4">
        {list.map((q) => (
          <li key={q.id} className="border p-4 rounded flex flex-col  gap-4">
            {editingId === q.id ? (
              <>
                <input
                  placeholder="عنوان"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="border p-1 rounded flex-1"
                />
                <input
                  placeholder="Slug"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="border p-1 rounded flex-1"
                />
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="border p-1 rounded"
                >

                  <option value="">بدون دسته‌بندی</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0])}
                />
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isPaid}
                    onChange={(e) => setForm({ ...form, isPaid: e.target.checked })}
                  />
                  <span>پولی</span>
                </label>

                <input
                  type="number"
                  step="0.01"
                  placeholder="قیمت"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="border p-1 rounded"
                />
                <div className="flex flex-row justify-center">
                  <button onClick={saveEdit} className="text-green-600">💾</button>
                  <button onClick={() => setEditingId(null)} className="text-gray-500">❌</button>
                </div>
              </>
            ) : (
              <>
                {q.imageUrl && (
                  <img
                    src={q.imageUrl}
                    alt={q.title}
                    className="w-12 h-12 object-cover rounded"
                  />
                )}
                <div className="flex-1">
                  <p className="font-semibold">{q.title}</p>
                  <p className="text-sm text-gray-600">
                    <code className="bg-gray-100 px-1 rounded">{q.slug}</code> —&nbsp;
                    {q.category?.name || 'بدون دسته‌بندی'} — {q.isPaid ? 'پولی' : 'رایگان'}
                  </p>
                  <p>{q.isPaid ? `پولی - ${q.price} تومان` : 'رایگان'}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(q)} className="text-blue-600">✏️</button>
                  <button onClick={() => deleteQ(q.id)} className="text-red-600">🗑️</button>
                  <Link
                    href={`/admin/questionnaires/${q.id}/questions`}
                    className="text-green-600"
                  >📋</Link>
                  <Link
                    href={`/admin/questionnaires/${q.id}/score-ranges`}
                    className="text-purple-600"
                    title="مدیریت بازه‌های امتیاز"
                  >📊</Link>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-4">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >قبلی</button>
          <span>{page} / {totalPages}</span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >بعدی</button>
        </div>
      )}
    </div>
  )
}
