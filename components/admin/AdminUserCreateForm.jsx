// components/admin/AdminUserCreateForm.jsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminUserCreateForm() {
  const [form, setForm]     = useState({ name: '', email: '', mobile: '', password: '', role: 'user' });
  const [error, setError]   = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      // اول بدنه را به صورت متن بخوان
      const text = await res.text();
      // اگر خالی بود یا HTML بود، دست نزن به JSON.parse
      let data;
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(`Invalid JSON response: ${text}`);
      }

      if (!res.ok) {
        // اگر سرور خطا داده، پیغامش را استفاده می‌کنیم
        throw new Error(data.error || `خطای سرور ${res.status}`);
      }

      alert(data.message || 'کاربر ایجاد شد');
      router.push('/admin/users');
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4 p-6 bg-white rounded shadow">
      {error && <p className="text-red-500">{error}</p>}
      {/* فیلدها */}
      <div>
        <label>نام</label>
        <input name="name" value={form.name} onChange={handleChange}
               className="w-full p-2 border rounded" required />
      </div>
      <div>
        <label>ایمیل</label>
        <input name="email" type="email" value={form.email} onChange={handleChange}
               className="w-full p-2 border rounded" required />
      </div>
      <div>
        <label>موبایل</label>
        <input name="mobile" value={form.mobile} onChange={handleChange}
               className="w-full p-2 border rounded" required />
      </div>
      <div>
        <label>رمز عبور</label>
        <input name="password" type="password" value={form.password} onChange={handleChange}
               className="w-full p-2 border rounded" required />
      </div>
      <div>
        <label>نقش</label>
        <select name="role" value={form.role} onChange={handleChange}
                className="w-full p-2 border rounded">
          <option value="user">کاربر</option>
          <option value="admin">ادمین</option>
        </select>
      </div>
      <button type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50">
        {loading ? 'در حال ثبت...' : 'ثبت کاربر'}
      </button>
    </form>
  );
}
