'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewQuestionnairePage() {
  const router = useRouter()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    title: '',
    slug: '',
    description: '',
    categoryId: '',
    isPaid: false,
     price: ''
  })
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/admin/categories')
      .then((res) => res.json())
      .then((j) => setCategories(j.data || []))
      .catch(() => setCategories([]))
  }, [])

  const uploadImage = async (file) => {
    const fm = new FormData()
    fm.append('image', file)
    const r = await fetch('/api/admin/questionnaires/upload', { method: 'POST', body: fm })
    const j = await r.json()
    return j.data.imageUrl
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      let imageUrl = null
      if (file) imageUrl = await uploadImage(file)

      const payload = {
        title: form.title,
        slug: form.slug,       // اگر خالی باشد در سرور از title تولید می‌شود
        description: form.description,
        categoryId: form.categoryId || null,
        isPaid: form.isPaid,
        price: parseFloat(form.price),
        ownerId: 1,            // TODO: مقدار واقعی کاربر لاگین‌شده را جایگزین کنید
        editorIds: [],         // اگر نیاز است
        imageUrl,
      }

      const res = await fetch('/api/admin/questionnaires', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'خطای ایجاد پرسشنامه')
      }

      router.push('/admin/questionnaires')
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold">ایجاد پرسشنامه جدید</h1>
      {error && <p className="text-red-600">{error}</p>}

      <div>
        <label className="block mb-1">عنوان</label>
        <input
          type="text"
          placeholder="عنوان پرسشنامه"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div>
        <label className="block mb-1">Slug (اختیاری)</label>
        <input
          type="text"
          placeholder="اگر خالی باشد از روی عنوان تولید می‌شود"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label className="block mb-1">توضیحات</label>
        <textarea
          placeholder="توضیحات"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label className="block mb-1">دسته‌بندی</label>
        <select
          value={form.categoryId}
          onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
          className="border p-2 w-full rounded"
        >
          <option value="">بدون دسته‌بندی</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="isPaid"
          checked={form.isPaid}
          onChange={(e) => setForm({ ...form, isPaid: e.target.checked })}
        />
        <label htmlFor="isPaid">پولی</label>
      </div>

       <div>
        <label>قیمت (اختیاری)</label>
        <input
          type="number"
          step="0.01"
          placeholder="قیمت"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label className="block mb-1">تصویر (اختیاری)</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? 'در حال ذخیره...' : 'ذخیره'}
      </button>
    </form>
  )
}
