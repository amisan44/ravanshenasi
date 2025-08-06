// app/cart/page.js
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useCart } from '../../context/CartContext';
import LoginForm from '@/components/LoginForm';
import RegisterForm from '@/components/RegisterForm';

// Modal wrapper component
function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="relative bg-white p-6 rounded shadow-lg max-w-md w-full">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 border border-gray-300 p-1 w-10"
          onClick={onClose}
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

export default function CartPage() {
  const { data: session } = useSession();
  const { items, removeItem, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  // Called after successful login
  const onLoginSuccess = () => {
    setShowAuthModal(false);
    handleCheckout();
  };

  const handleCheckoutClick = () => {
    if (!session) {
      setAuthMode('login');
      setShowAuthModal(true);
    } else {
      handleCheckout();
    }
  };

  const handleCheckout = async () => {
    if (!items.length) return;
    const serviceTypeId = items[0].serviceTypeId;
    if (!serviceTypeId) {
      alert('نوع سرویس نامعتبر است.');
      return;
    }

    // Determine period: for domains (serviceTypeId=1) use year field
    let period;
    if (serviceTypeId === 1) {
      period = items[0].year || 1;
    } else {
      period = items[0].period || 1;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/orders/create', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, serviceTypeId, period }),
      });
      const text = await res.text();
      if (!res.ok) throw new Error(text || `HTTP ${res.status}`);
      const data = JSON.parse(text);
      if (data.error) throw new Error(data.error);

      clearCart();
      alert('سفارش با موفقیت ثبت شد.');
      router.push(`/user/invoices/${data.invoiceId}`);
    } catch (err) {
      console.error('Checkout failed:', err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!items.length) {
    return (
      <div className="max-w-xl mx-auto mt-10 p-4 bg-white shadow rounded text-center">
        <p>سبد خرید شما خالی است.</p>
        <button
          onClick={() => router.push('/domains')}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          جستجوی دامنه
        </button>
      </div>
    );
  }

  const totalPrice = items.reduce((sum, i) => sum + (i.price || 0), 0);

  return (
    <>
      <div className="max-w-xl mx-auto mt-10 p-4 bg-white shadow rounded">
        <h1 className="text-[20px] font-bold mb-4">سبد خرید</h1>
        <ul>
          {items.map((item, idx) => (
            <li key={idx} className="flex justify-between items-center mb-2 border-b pb-2">
              <div>
                <p className="mt-2"><strong>{item.title || item.domain}</strong></p>
                {item.year != null && <p>مدت: {item.year} سال</p>}
                {item.period != null && serviceTypeId !==1 && <p>دوره: {item.period} ماه</p>}
                <p className="mt-2 text-[12px]">قیمت: {item.price.toLocaleString()} ریال</p>
              </div>
              <button
                onClick={() => removeItem(idx)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                حذف
              </button>
            </li>
          ))}
        </ul>
        <div className="flex justify-between items-center mt-4">
          <p className="font-semibold">جمع کل: {totalPrice.toLocaleString()} ریال</p>
          <button
            onClick={handleCheckoutClick}
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? 'در حال ثبت سفارش...' : 'ثبت سفارش و پرداخت'}
          </button>
        </div>
      </div>

      {showAuthModal && (
        <Modal onClose={() => setShowAuthModal(false)}>
          <div className="flex mb-4">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 p-2 ${authMode === 'login' ? 'border-b-2 border-blue-600' : ''}`}
            >
              ورود
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`flex-1 p-2 ${authMode === 'register' ? 'border-b-2 border-blue-600' : ''}`}
            >
              ثبت‌نام
            </button>
          </div>
          {authMode === 'login' ? (
            <LoginForm onSuccess={onLoginSuccess} />
          ) : (
            <RegisterForm />
          )}
        </Modal>
      )}
    </>
  );
}
