'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

export default function ScoreRangePage() {
  const { id } = useParams()
  const [ranges, setRanges] = useState([])
  const [form, setForm] = useState({ minScore: '', maxScore: '', description: '', editId: null })

  const fetchRanges = async () => {
    const res = await fetch(`/api/admin/score-ranges?questionnaireId=${id}`)
    const data = await res.json()
    setRanges(data)
  }

  useEffect(() => {
    fetchRanges()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const method = form.editId ? 'PUT' : 'POST'
    const url = form.editId ? `/api/admin/score-ranges/${form.editId}` : `/api/admin/score-ranges`
    const payload = {
      questionnaireId: parseInt(id),
      minScore: parseInt(form.minScore),
      maxScore: parseInt(form.maxScore),
      description: form.description,
    }

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    setForm({ minScore: '', maxScore: '', description: '', editId: null })
    fetchRanges()
  }

  const handleDelete = async (rangeId) => {
    if (confirm('آیا مطمئنید؟')) {
      await fetch(`/api/admin/score-ranges/${rangeId}`, { method: 'DELETE' })
      fetchRanges()
    }
  }

  const handleEdit = (range) => {
    setForm({ ...range, editId: range.id })
  }

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">مدیریت رنج‌های امتیاز پرسشنامه</h2>

      <form onSubmit={handleSubmit} className="space-y-3 mb-6">
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="حداقل امتیاز"
            value={form.minScore}
            onChange={(e) => setForm({ ...form, minScore: e.target.value })}
            className="border p-2 flex-1"
            required
          />
          <input
            type="number"
            placeholder="حداکثر امتیاز"
            value={form.maxScore}
            onChange={(e) => setForm({ ...form, maxScore: e.target.value })}
            className="border p-2 flex-1"
            required
          />
        </div>
        <input
          type="text"
          placeholder="توضیح"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-2 w-full"
          required
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          {form.editId ? 'ویرایش' : 'افزودن'}
        </button>
      </form>

      <ul className="space-y-2">
        {ranges.map((r) => (
          <li key={r.id} className="border p-3 rounded flex justify-between items-center">
            <div>
              {r.minScore} - {r.maxScore} : <strong>{r.description}</strong>
            </div>
            <div className="space-x-2">
              <button onClick={() => handleEdit(r)} className="text-blue-600">ویرایش</button>
              <button onClick={() => handleDelete(r.id)} className="text-red-600">حذف</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
