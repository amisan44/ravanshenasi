'use client';

import { useState } from 'react';
import LoginForm from '../LoginForm';

export default function LoginModal({ onClose }) {
  const [loggedIn, setLoggedIn] = useState(false);

  const handleSuccess = () => {
    // وقتی لاگین موفق بود
    setLoggedIn(true);
    const redirect = localStorage.getItem('redirect_after_login');
    if (redirect) {
      localStorage.removeItem('redirect_after_login');
      window.location.href = redirect;
    } else {
      // اگر مسیری نبود، صفحه را رفرش کن
      window.location.reload();
    }
  };

  if (loggedIn) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-full max-w-md relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-xl font-bold mb-4 text-center">برای ادامه لطفاً وارد شوید</h2>
        <LoginForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
}
