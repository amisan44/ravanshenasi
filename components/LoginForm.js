// components/LoginForm.js
'use client';

import { signIn, getSession } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';


export default function LoginForm({ onSuccess }) {
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. تلاش برای لاگین
      const res = await signIn('credentials', {
        redirect: false,
        identifier: form.identifier,
        password: form.password,
      });

      if (res?.error) {
        alert('ورود ناموفق: ' + res.error);
        setLoading(false);
        return;
      }

      // 2. دریافت سشن و خواندن نقش کاربر
      const session = await getSession();
      const role = session?.user?.role;

      // 3. اجرای callback در صورت وجود
      if (onSuccess) {
        onSuccess();
      }

      // 4. هدایت بسته به نقش با رفرش کامل برای اجرای دوباره Script منو
      const destination = role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
      
      // اضافه کردن شرط برای اطمینان از اینکه در صفحه لاگین هستیم
      // این شرط بررسی می کند که آیا مسیر فعلی دقیقاً '/' است (فرض بر این است که صفحه لاگین در روت '/' قرار دارد)
      // اگر صفحه لاگین شما مسیر دیگری دارد (مثلا '/login')، باید آن را اینجا جایگزین کنید.
      if (router.pathname === '/') { // اینجا مسیر صفحه لاگین خود را وارد کنید، مثلاً '/login'
        window.location.assign(destination);
      } else {
        // در غیر این صورت، از router.push استفاده کنید که SPA ناوبری را حفظ کند
        // یا بسته به نیاز شما، رفتار متفاوتی داشته باشد.
        router.push(destination);
      }

    } catch (err) {
      console.error('Login error:', err);
      alert('خطا در ورود. لطفاً مجدداً تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="bg-white flex justify-center items-center min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="p-8 w-full max-w-md border border-gray-200 rounded-xl shadow-sm"
      >
        <div className="mb-4">
          <label htmlFor="identifier" className="block text-sm font-medium mb-1">
            ایمیل یا موبایل
          </label>
          <input
            id="identifier"
            name="identifier"
            value={form.identifier}
            onChange={handleChange}
            className="w-full p-2 border border-gray-200 rounded"
            required
            disabled={loading}
          />
        </div>
        <div className="mb-6">
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            رمز عبور
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-2 border border-gray-200 rounded"
            required
            disabled={loading}
          />
        </div>


        <div className="py-3 flex items-center text-xs text-gray-400 uppercase before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-neutral-500 dark:before:border-neutral-600 dark:after:border-neutral-600">بازیابی</div>
        <div className="mb-5 mt-5">
          <Link href="" className="inline-flex items-center gap-x-1 text-sm text-blue-600 decoration-2 hover:underline focus:outline-hidden focus:underline font-medium dark:text-blue-500">فراموشی کلمه عبور</Link>
        </div>
        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          disabled={loading}
        >
          {loading ? 'در حال ورود...' : 'ورود'}
        </button>
      </form>
    </div>
  );
}