'use client';
import { useState } from 'react';

export default function TicketFilters({ onFilter }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');

  const handleChange = () => {
    onFilter({ query, status });
  };

  return (
    <div className="flex flex-wrap gap-3 mb-6 items-center">
      <input
        type="text"
        placeholder="جستجو در عنوان یا شماره تیکت"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyUp={handleChange}
        className="border p-2 rounded w-64"
      />

      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          handleChange();
        }}
        className="border p-2 rounded"
      >
        <option value="">همه وضعیت‌ها</option>
        <option value="open">باز</option>
        <option value="closed">بسته</option>
        <option value="pending">در انتظار</option>
      </select>
    </div>
  );
}
