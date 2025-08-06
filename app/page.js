// app/page.js
import Cards from '../components/homepage/Cards'
import Hero from '../components/homepage/Hero'
import Whats from '../components/homepage/Whats'
import FreeQuestionnairesCarousel from '../components/homepage/FreeQuestionnairesCarousel'
import CategoryList from '../components/homepage/CategoryList'

export default function Home() {
  return (
    <>
      <Hero />
      <Cards />
      <Whats />
      

<div className="grid grid-cols-2 grid-rows-1 gap-4">
    <div className="p-10">
            <h2 className="text-2xl font-bold mb-4">دسته‌بندی‌ها</h2>
      <CategoryList limit={4} />
    </div>
    <div className="p-10">
      <img src="/images/global-team.svg"/>
    </div>
</div>
         <section className="p-8">

    </section>
      <FreeQuestionnairesCarousel />
    </>
  )
}
