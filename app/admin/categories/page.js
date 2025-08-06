'use client'
import { useEffect, useState } from 'react'

export default function CategoryPage() {
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [total, setTotal] = useState(0)

  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [file, setFile] = useState(null)

  const [editingId, setEditingId] = useState(null)
  const [editingName, setEditingName] = useState('')
  const [editingSlug, setEditingSlug] = useState('')
  const [editingImage, setEditingImage] = useState(null)

  const load = async () => {
    const res = await fetch(`/api/admin/categories?search=${encodeURIComponent(search)}&page=${page}&pageSize=${pageSize}`)
    const json = await res.json()
    if (json.data) {
      setCategories(json.data)
      setTotal(json.total)
    }
  }

  useEffect(() => {
    load()
  }, [search, page])

  const uploadImage = async (file) => {
    const form = new FormData()
    form.append('image', file)
    const res = await fetch('/api/admin/categories/upload', { method: 'POST', body: form })
    const { data } = await res.json()
    return data.imageUrl
  }

  const addCategory = async (e) => {
    e.preventDefault()
    let imageUrl = null
    if (file) imageUrl = await uploadImage(file)
    await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, slug, imageUrl }),
    })
    setName(''); setSlug(''); setFile(null); setPage(1); load()
  }

  const deleteCategory = async (id) => {
    if (!confirm('آیا مطمئن هستید؟')) return
    await fetch(`/api/admin/categories/${id}`, { method: 'DELETE' })
    if (categories.length === 1 && page > 1) setPage(page - 1)
    else load()
  }

  const startEdit = (cat) => {
    setEditingId(cat.id)
    setEditingName(cat.name)
    setEditingSlug(cat.slug || '')
    setEditingImage(cat.imageUrl || null)
  }

  const saveEdit = async (id) => {
    let imageUrl = editingImage
    if (file) imageUrl = await uploadImage(file)
    await fetch(`/api/admin/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: editingName, slug: editingSlug, imageUrl }),
    })
    setEditingId(null); setFile(null); load()
  }

  const totalPages = Math.ceil(total / pageSize)

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold">مدیریت دسته‌بندی‌ها</h1>

      {/* فرم ایجاد */}
      <form onSubmit={addCategory} className="flex gap-2 items-center flex-wrap">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="نام دسته‌بندی"
          className="border p-2 rounded flex-1 min-w-[200px]"
        />
        <input
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          placeholder="slug انگلیسی"
          className="border p-2 rounded flex-1 min-w-[200px]"
        />
        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">➕ افزودن</button>
      </form>

      {/* جستجو */}
      <div className="flex items-center gap-2">
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          placeholder="جستجو..."
          className="border p-2 rounded flex-1"
        />
        <span className="text-sm text-gray-600">{total} نتیجه</span>
      </div>

      {/* لیست دسته‌بندی‌ها */}
      <ul className="space-y-4 mt-4">
        {categories.map((cat) => (
          <li key={cat.id} className="border p-4 rounded flex items-center gap-4 flex-wrap">
            {editingId === cat.id ? (
              <>
                <input
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  className="border p-1 rounded flex-1 min-w-[150px]"
                />
                <input
                  value={editingSlug}
                  onChange={(e) => setEditingSlug(e.target.value)}
                  className="border p-1 rounded flex-1 min-w-[150px]"
                />
                <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
                <button onClick={() => saveEdit(cat.id)} className="text-green-600">💾</button>
                <button onClick={() => setEditingId(null)} className="text-gray-500">❌</button>
              </>
            ) : (
              <>
                {cat.imageUrl && (
                  <img src={cat.imageUrl} alt={cat.name} className="w-12 h-12 object-cover rounded" />
                )}
                <span className="flex-1">{cat.name}</span>
                <code className="text-xs text-gray-500">slug: {cat.slug}</code>
                <button onClick={() => startEdit(cat)} className="text-blue-600">✏️</button>
                <button onClick={() => deleteCategory(cat.id)} className="text-red-600">🗑️</button>
              </>
            )}
          </li>
        ))}
      </ul>

      {/* صفحه‌بندی */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-4">
          <button onClick={() => page > 1 && setPage(page - 1)} disabled={page === 1}
            className="px-3 py-1 border rounded disabled:opacity-50">قبلی</button>
          <span>{page} / {totalPages}</span>
          <button onClick={() => page < totalPages && setPage(page + 1)} disabled={page === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50">بعدی</button>
        </div>
      )}
    </div>
  )
}
