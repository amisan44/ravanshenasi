"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function LogoMarquee() {
  const [activeLogoIndex, setActiveLogoIndex] = useState(null)

  // تعداد کل لوگوها رو اینجا مشخص کن
  const totalLogos = 16

  // آرایه‌ای از آبجکت‌های { id, src, alt }
  const logos = Array.from({ length: totalLogos }, (_, i) => ({
    id: i + 1,
    src: `/logos/logo${i + 1}.png`,
    alt: `Logo ${i + 1}`,
  }))

  useEffect(() => {
    function selectRandom() {
      const idx = Math.floor(Math.random() * logos.length)
      setActiveLogoIndex(idx)
      // انیمیشن رو بعد ۱ ثانیه ریست کن
      setTimeout(() => setActiveLogoIndex(null), 1000)
    }

    selectRandom()
    const timer = setInterval(selectRandom, 2000)
    return () => clearInterval(timer)
  }, [logos.length])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-8 gap-4">
      {logos.map((logo, idx) => (
        <div
          key={logo.id}
          className={`
            bg-white rounded-lg border border-gray-200 shadow-sm
            transition-all duration-300 overflow-hidden
            ${
              activeLogoIndex === idx
                ? "scale-110 shadow-lg ring-4 ring-blue-500 ring-opacity-50"
                : "hover:shadow-md"
            }
          `}
        >
          <div className="flex items-center justify-center p-2 relative">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={200}
              height={200}
              className="object-contain"
            />
            {activeLogoIndex === idx && (
              <div className="absolute inset-0 animate-pulse-ring">
                <div className="absolute inset-0 rounded-md bg-blue-500 opacity-20 animate-pulse"></div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
