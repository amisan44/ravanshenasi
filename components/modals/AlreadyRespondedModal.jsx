'use client'
export default function AlreadyRespondedModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4">شما قبلاً این پرسشنامه را پر کرده‌اید</h2>
        <button
          onClick={onClose}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          بازگشت
        </button>
      </div>
    </div>
  )
}
