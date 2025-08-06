'use client'

import { useState } from 'react'
import Editor from 'react-simple-wysiwyg'

export default function OrderNoteAdminPage() {
  const [orderId, setOrderId] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState(null)

  const handleLoad = async () => {
    setStatus(null)
    const res = await fetch(`/api/admin/order-notes?orderId=${orderId}`)
    const data = await res.json()
    if (data.note?.content) {
      setContent(data.note.content)
    } else {
      setContent('')
    }
  }

  const handleSave = async () => {
    const res = await fetch('/api/admin/order-notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId: +orderId, content }),
    })

    const data = await res.json()
    if (data.success) {
      setStatus('✅ اطلاعات با موفقیت ذخیره شد')
      setOrderId('')
      setContent('')
    } else {
      setStatus('❌ خطا در ذخیره اطلاعات')
    }
  }

  return (
    <main className="p-6 max-w-2xl mx-auto bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">افزودن اطلاعات محرمانه سفارش</h1>

      <label className="block mb-1 font-medium">شماره سفارش</label>
      <input
        type="number"
        className="w-full border p-2 rounded mb-3"
        value={orderId}
        onChange={e => setOrderId(e.target.value)}
        onBlur={handleLoad}
        placeholder="مثلاً 123"
      />

      <label className="block mb-1 font-medium">اطلاعات محرمانه (HTML)</label>
      <Editor
        value={content}
        onChange={e => setContent(e.target.value)}
        className="border rounded p-2 border-gray-300"
      />

      <button
        onClick={handleSave}
        className="px-4 py-2 bg-blue-600 text-white rounded mt-4"
      >
        ذخیره اطلاعات
      </button>

      {status && (
        <p className={`mt-4 text-sm ${status.startsWith('✅') ? 'text-green-600' : 'text-red-600'}`}>
          {status}
        </p>
      )}
    </main>
  )
}
