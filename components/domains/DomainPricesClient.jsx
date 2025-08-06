'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';

export default function DomainPricesClient({
  initialData,
  totalCount,
  currentPage,
  pageSize,
  initialFilter = "",
}) {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const totalPages   = Math.ceil(totalCount / pageSize);

  const [filter, setFilter] = useState(initialFilter);
  const [data, setData]     = useState(initialData);

  // هر بار initialData تغییر کند، data را بروزرسانی کن
  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  // دی‌بونس برای جلوگیری از فراخوان‌های مکرر هنگام تایپ
  const debounceRef = useRef(null);
  const onFilterChange = (e) => {
    const v = e.target.value;
    setFilter(v);

    // پاک کردن تایمر قبلی
    clearTimeout(debounceRef.current);
    // بعد از 300ms، URL را آپدیت کن
    debounceRef.current = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (v) params.set('filter', v);
      else params.delete('filter');
      params.set('page', '1');
      // حفظ pageSize اگر لازم شد
      params.set('size', String(pageSize));

      router.replace(`/domains/prices?${params.toString()}`);
    }, 300);
  };

  const goToPage = (page) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    // filter و size که قبلاً هستند
    router.push(`/domains/prices?${params.toString()}`);
  };

  return (
    <div className="space-y-4">
      {/* ورودی فیلتر (بدون دکمه) */}
      <div>
        <label className="block mb-1 font-medium">فیلتر بر حسب پسوند:</label>
        <input
          type="text"
          value={filter}
          onChange={onFilterChange}
          placeholder="مثلاً com یا ir"
          className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* جدول */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2 text-center">پسوند</th>
              <th className="border px-4 py-2 text-center">سال</th>
              <th className="border px-4 py-2 text-center">قیمت (تومان)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((domain) => (
              <tr key={domain.id} className="hover:bg-gray-50">
                <td className="border px-4 py-2 text-center">{domain.name}</td>
                <td className="border px-4 py-2 text-center">{domain.year}</td>
                <td className="border px-4 py-2 text-center">
                  {domain.price.toLocaleString()}
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={3} className="border px-4 py-2 text-center text-gray-500">
                  رکوردی پیدا نشد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* پیجینیشن */}
      <div className="flex justify-center items-center gap-3 mt-4 text-gray-700">
        <button
          disabled={currentPage <= 1}
          onClick={() => goToPage(currentPage - 1)}
          className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
        >
          قبلی
        </button>
        <span>
          صفحه {currentPage} از {totalPages}
        </span>
        <button
          disabled={currentPage >= totalPages}
          onClick={() => goToPage(currentPage + 1)}
          className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
        >
          بعدی
        </button>
      </div>
    </div>
  );
}
