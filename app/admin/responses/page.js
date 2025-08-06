'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

export default function ResponsesPage() {
  const { status } = useSession()
  const router = useRouter()

  const [responses, setResponses] = useState([])
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [questionnaires, setQuestionnaires] = useState([])
  const [selectedQIds, setSelectedQIds] = useState([])

  const totalPages = Math.ceil(total / pageSize)

  // لود لیست پرسشنامه‌ها برای فیلتر
  useEffect(() => {
    fetch('/api/admin/questionnaires')
      .then((r) => r.json())
      .then((j) => setQuestionnaires(j.data || []))
  }, [])

  // لود پاسخ‌ها
  useEffect(() => {
    const params = new URLSearchParams({
      page,
      pageSize,
      search,
    })
    if (selectedQIds.length) {
      params.set('questionnaireIds', selectedQIds.join(','))
    }
    fetch(`/api/admin/responses?${params.toString()}`)
      .then((r) => r.json())
      .then(({ data, total }) => {
        setResponses(data)
        setTotal(total)
      })
  }, [search, page, selectedQIds])

  if (status !== 'authenticated') return <p>در حال بررسی دسترسی...</p>

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">پاسخ‌های کاربران</h1>

      {/* جستجو */}
      <input
        type="text"
        placeholder="جستجو بر اساس کاربر یا پرسشنامه..."
        className="border p-2 rounded w-full"
        value={search}
        onChange={(e) => { setPage(1); setSearch(e.target.value) }}
      />

      {/* فیلتر پرسشنامه */}
      <div className="flex flex-wrap gap-2 mt-2">
        {questionnaires.map((q) => (
          <label key={q.id} className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={selectedQIds.includes(q.id)}
              onChange={() => {
                setPage(1)
                setSelectedQIds((prev) =>
                  prev.includes(q.id)
                    ? prev.filter((x) => x !== q.id)
                    : [...prev, q.id]
                )
              }}
            />
            {q.title}
          </label>
        ))}
      </div>

      {/* جدول پاسخ‌ها */}
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">#</th>
            <th className="border p-2">کاربر</th>
            <th className="border p-2">پرسشنامه</th>
            <th className="border p-2">امتیاز کل</th>
            <th className="border p-2">نتیجه</th>
            <th className="border p-2">تاریخ</th>
          </tr>
        </thead>
        <tbody>
          {responses.map((r, i) => (
            <tr
              key={r.id}
              className="hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push(`/admin/responses/${r.id}`)}
            >
              <td className="border p-2">{(page - 1) * pageSize + i + 1}</td>
              <td className="border p-2">{r.user}</td>
              <td className="border p-2">{r.questionnaire}</td>
              <td className="border p-2">{r.totalScore}</td>
              <td className="border p-2">{r.result}</td>
              <td className="border p-2">{new Date(r.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* صفحه‌بندی */}
      <div className="flex justify-center gap-2 mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          قبلی
        </button>
        <span className="px-3 py-1">{page} / {totalPages}</span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          بعدی
        </button>
      </div>
    </div>
  )
}
