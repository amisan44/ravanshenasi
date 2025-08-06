// components/domains/Domainprice.jsx
"use client";

import { useEffect, useState } from 'react';

/**
 * @param {{ year?: number, extensions?: string[] }} props
 *   - year: عدد سال (پیش‌فرض 1)
 *   - extensions: آرایه‌ی پسوندهایی که می‌خواهیم نمایش دهیم (مثال ['com','org'])
 */
export default function Domainprice({ year = 1, extensions = [] }) {
  const [data, setData]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    async function fetchPrices() {
      try {
        // ساخت query string دینامیک
        const params = new URLSearchParams({ year: String(year) });
        if (extensions.length) {
          params.set('extensions', extensions.map(e => e.toLowerCase()).join(','));
        }
        const res = await fetch(`/api/domains/prices?${params.toString()}`);
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(`HTTP ${res.status} ${txt}`);
        }
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error('Failed to load domain prices:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPrices();
  }, [year, extensions.join(',')]); // وقتی props تغییر کند دوباره fetch می‌شود

  if (loading) return <div className="p-4">در حال بارگذاری قیمت‌ها…</div>;
  if (error)   return <div className="p-4 text-red-500">خطا: {error}</div>;
  if (!data.length) return <div className="p-4">قیمتی یافت نشد.</div>;

  return (
    <div className="flex flex-wrap gap-4 justify-center mt-6">
      {data.map(({ name, price }) => (
        <button
          key={name}
          type="button"
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded shadow hover:shadow-md transition"
        >
          <span className="text-[13px] font-normal text-green-600 uppercase ">{name}</span>
          <small className="text-[13px] font-normal text-gray-600">
            {price.toLocaleString()} تومان / سال
          </small>
        </button>
      ))}
    </div>
  );
}
