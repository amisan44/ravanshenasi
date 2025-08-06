'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import AlreadyRespondedModal from '@/components/modals/AlreadyRespondedModal'
import ThankYouModal from '@/components/modals/ThankYouModal'

export default function QuestionnairePageClient({ questionnaire }) {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [formValues, setFormValues] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [showAlready, setShowAlready] = useState(false)
  const [showThankYou, setShowThankYou] = useState(false)
  const [checkedBefore, setCheckedBefore] = useState(false)

  // ۱. بررسی پاسخ قبلی به محض mount
  useEffect(() => {
    if (status !== 'authenticated') {
      // اگر هنوز session بارگیری نشده یا لاگین نیست، نادیده بگیر
      return
    }
    const check = async () => {
      try {
        const res = await fetch(
          `/api/public/questionnaire/${questionnaire.id}/responses/check?userId=${session.user.id}`
        )
        const { exists } = await res.json()
        if (exists) {
          setShowAlready(true)
        }
      } catch (err) {
        console.error('Error checking previous response:', err)
      } finally {
        setCheckedBefore(true)
      }
    }
    check()
  }, [questionnaire.id, session, status])

  // اگر هنوز چک قبلی تمام نشده، هیچ‌چیز نمایش نده (یا لودینگ)
  if (status === 'loading' || (status === 'authenticated' && !checkedBefore)) {
    return null
  }

  // اگر قبلاً پاسخ داده، مودال باز و فرم پنهان
  if (showAlready) {
    return (
      <AlreadyRespondedModal onClose={() => router.push('/questionnaires')} />
    )
  }

  // ۲. باقی منطق فرم و ثبت پاسخ
  const handleChange = (questionId, value, multi = false) => {
    setFormValues((prev) => {
      if (multi) {
        const arr = prev[questionId] || []
        if (arr.includes(value)) {
          return { ...prev, [questionId]: arr.filter((v) => v !== value) }
        }
        return { ...prev, [questionId]: [...arr, value] }
      }
      return { ...prev, [questionId]: value }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    const userId = session?.user?.id

    const answers = questionnaire.questions.flatMap((q) => {
      const val = formValues[q.id]
      if (q.inputType === 'CHECKBOX') {
        return (val || []).map((optId) => ({
          questionId: q.id,
          optionId: Number(optId),
        }))
      }
      if (q.inputType === 'RADIO') {
        return [{ questionId: q.id, optionId: Number(val) }]
      }
      return [{ questionId: q.id, text: String(val ?? '') }]
    })

    try {
      const res = await fetch(
        `/api/public/questionnaire/${questionnaire.id}/responses`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, answers }),
        }
      )
      if (res.ok) {
        setShowThankYou(true)
      } else {
        alert('خطا در ثبت پاسخ‌ها')
      }
    } catch (err) {
      console.error(err)
      alert('خطا در ارسال پاسخ')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto p-6 space-y-6">
        <h1 className="text-2xl font-bold">{questionnaire.title}</h1>
        {questionnaire.description && (
          <p className="text-gray-600 mb-4">{questionnaire.description}</p>
        )}
        {questionnaire.questions.map((q, i) => (
          <div key={q.id} className="space-y-2">
            <p className="font-medium">
              {i + 1}. {q.text} {q.required && <span className="text-red-500">*</span>}
            </p>
            {/* رندر انواع فیلدها */}
            {q.inputType === 'RADIO' &&
              q.answerOptions.map((opt) => (
                <label key={opt.id} className="block">
                  <input
                    type="radio"
                    name={`q_${q.id}`}
                    value={opt.id}
                    required={q.required}
                    onChange={() => handleChange(q.id, opt.id)}
                    className="mr-2"
                  />
                  {opt.text}
                </label>
              ))}
            {q.inputType === 'CHECKBOX' &&
              q.answerOptions.map((opt) => (
                <label key={opt.id} className="block">
                  <input
                    type="checkbox"
                    name={`q_${q.id}`}
                    value={opt.id}
                    onChange={() => handleChange(q.id, opt.id, true)}
                    className="mr-2"
                  />
                  {opt.text}
                </label>
              ))}
            {q.inputType === 'TEXT' && (
              <input
                type="text"
                required={q.required}
                onChange={(e) => handleChange(q.id, e.target.value)}
                className="w-full border p-2 rounded"
              />
            )}
            {q.inputType === 'TEXTAREA' && (
              <textarea
                required={q.required}
                onChange={(e) => handleChange(q.id, e.target.value)}
                className="w-full border p-2 rounded"
              />
            )}
            {q.inputType === 'NUMBER' && (
              <input
                type="number"
                required={q.required}
                onChange={(e) => handleChange(q.id, e.target.value)}
                className="w-full border p-2 rounded"
              />
            )}
            {q.inputType === 'FILE' && (
              <input
                type="file"
                required={q.required}
                onChange={(e) => handleChange(q.id, e.target.files[0])}
                className="w-full"
              />
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {submitting ? 'در حال ارسال...' : 'ثبت پاسخ‌ها'}
        </button>
      </form>

      {showThankYou && (
        <ThankYouModal
          questionnaireId={questionnaire.id}
          onClose={() => {
            setShowThankYou(false)
            router.push('/questionnaires')
          }}
        />
      )}
    </>
  )
}
