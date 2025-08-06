'use client'

import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function FreeQuestionnairesCarousel() {
  const [questionnaires, setQuestionnaires] = useState([])

  useEffect(() => {
    fetch('/api/public/questionnaires/free')
      .then(res => res.json())
      .then(json => setQuestionnaires(json.data || []))
      .catch(console.error)
  }, [])

  if (questionnaires.length === 0) return null

  return (
    <section className="my-10 px-4">
      <h2 className="text-2xl font-bold mb-6 text-center">پرسشنامه‌های رایگان</h2>
<Swiper
  modules={[Navigation, Pagination, Autoplay]}
  spaceBetween={20}
  slidesPerView={1}
  navigation
  
  autoplay={{
    delay: 3000, // هر ۳ ثانیه
    disableOnInteraction: false, // توقف نشه بعد از کلیک
  }}
  breakpoints={{
    640: { slidesPerView: 1.5 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
>
        {questionnaires.map((q) => (
          <SwiperSlide key={q.id}>
            <div className="bg-white rounded shadow p-4 text-center">
              <img
                src={q.imageUrl || '/images/placeholder.jpg'}
                alt={q.title}
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h3 className="text-lg font-semibold">{q.title}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
