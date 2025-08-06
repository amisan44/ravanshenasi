// File: app/questionnaires/[slug]/pay/page.client.js (Client)
'use client';
import { useRouter } from 'next/navigation';

export default function PaymentPageClient({ title, price, slug }) {
  const router = useRouter();
  const handlePayment = () => {
    // integrate payment gateway logic
    router.push(`/questionnaires/${slug}`);
  };

  return (
    <div className="max-w-md mx-auto p-6 space-y-6 text-center">
      <h1 className="text-2xl font-bold">پرداخت پرسشنامه</h1>
      <p className="text-lg">«{title}»</p>
      <p className="text-xl font-semibold">{price} تومان</p>
      <button onClick={handlePayment} className="mt-4 bg-blue-600 text-white px-6 py-2 rounded">
        پرداخت
      </button>
    </div>
  );
}
