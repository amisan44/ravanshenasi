// components/RegisterForm.js
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', role: 'user' });
  const router = useRouter();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

const handleSubmit = async (e) => {
  e.preventDefault();
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form), // اینجا فقط form بدون role: 'user'
  });
  let data;
  try { data = await res.json(); } catch (e) { data = {}; }
  if (res.ok) {
    alert(data.message || 'ثبت‌نام موفق');
    router.push('/auth/login');
  } else {
    alert(data.error || 'ثبت‌نام با خطا مواجه شد');
  }
};


  return (
    <div className='bg-white flex justify-center items-center flex-grow min-h-screen'>
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 space-y-4">

<div className="grid sm:grid-cols-2 gap-2">
  <label
    htmlFor="role-user"
    className={`flex p-3 w-full border rounded-lg text-sm cursor-pointer
      ${form.role === 'user' ? 'border-blue-500 ring-1 ring-blue-200' : 'border-gray-200'}
    `}
  >
    <input
      id="role-user"
      type="radio"
      name="role"
      value="user"
      checked={form.role === 'user'}
      onChange={handleChange}
      className="shrink-0 mt-0.5 border-gray-200 rounded-full text-blue-600 focus:ring-blue-500"
    />
    <span className="text-sm text-gray-700 ms-3">کاربر</span>
  </label>

  <label
    htmlFor="role-partner"
    className={`flex p-3 w-full border rounded-lg text-sm cursor-pointer
      ${form.role === 'partner' ? 'border-blue-500 ring-1 ring-blue-200' : 'border-gray-200'}
    `}
  >
    <input
      id="role-partner"
      type="radio"
      name="role"
      value="partner"
      checked={form.role === 'partner'}
      onChange={handleChange}
      className="shrink-0 mt-0.5 border-gray-200 rounded-full text-blue-600 focus:ring-blue-500"
    />
    <span className="text-sm text-gray-700 ms-3">همکار</span>
  </label>
</div>



      <input
        name="name"
        placeholder="نام"
        value={form.name}
        onChange={handleChange}
        className="w-full p-2 border border-gray-200 rounded"
        required
      />
      <input
        name="email"
        type="email"
        placeholder="ایمیل"
        value={form.email}
        onChange={handleChange}
        className="w-full p-2 border border-gray-200 rounded"
        required
      />
      <input
        name="mobile"
        placeholder="شماره موبایل"
        value={form.mobile}
        onChange={handleChange}
        className="w-full p-2 border border-gray-200 rounded"
        required
      />
      <input
        name="password"
        type="password"
        placeholder="رمز عبور"
        value={form.password}
        onChange={handleChange}
        className="w-full p-2 border border-gray-200 rounded"
        required
      />
      <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
        ثبت‌نام
      </button>
    </form>
    </div>
  );
}
