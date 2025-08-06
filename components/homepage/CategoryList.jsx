'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function CategoryList({ limit = 6 }) {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetch(`/api/categories?limit=${limit}`)
      .then(res => res.json())
      .then(setCategories)
      .catch(err => console.error('خطا در دریافت دسته‌بندی‌ها:', err))
  }, [limit])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {categories.map(category => (
        <Link
          key={category.id}
          href={`/questionnaires?category=${category.slug}`}
          className="bg-amber-100 shadow rounded p-1 relative flex items-center overflow-hidden"
        >
          {category.imageUrl ? (
            <img
              src={category.imageUrl}
              alt={category.name}
              className="w-12 h-12 object-cover rounded-full mb-2"
            />
          ) : (
            <div className="w-12 h-12 bg-gray-200 rounded mb-2"></div>
          )}
          <h3 className="text-sm font-semibold pr-3">{category.name}</h3>
        </Link>
      ))}
    </div>
  )
}
