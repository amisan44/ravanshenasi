'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function ThankYouModal({ questionnaireId, onClose }) {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
      router.push('/questionnaires') // صفحه لیست پرسشنامه‌ها
    }, 2500)
    return () => clearTimeout(timer)
  }, [onClose, router])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-full max-w-sm text-center">
        <h2 className="text-xl font-bold mb-4">ممنون از پاسخ‌های شما!</h2>
        <p>پاسخ‌های شما با موفقیت ثبت شد.</p>
      </div>
    </div>
  )
}
