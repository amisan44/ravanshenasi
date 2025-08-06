// components/modals/PaymentModal.jsx
'use client'

export default function PaymentModal({ title, onCancel, onPay }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-full max-w-md text-center space-y-4">
        <h2 className="text-xl font-bold">این پرسشنامه پولی است</h2>
        <p>چنانچه قصد پر کردن این فرم را دارید باید آن را پرداخت نمایید.</p>
        <div className="flex justify-center gap-4 mt-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 border rounded"
          >
            انصراف
          </button>
          <button
            onClick={onPay}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            پرداخت
          </button>
        </div>
      </div>
    </div>
  )
}