import { MarqueeDemoVertical } from './Marquee';

export default function HeroSection() {

  return (

<section className="bg-amber-100">
  
<div className="flex flex-col items-center justify-center">

<div className="grid grid-cols-2 grid-rows-1 gap-4 h-3/4 ">
    <div className="text-center place-content-center">
      <h1 className="text-right text-blue-600 text-[50px] font-bold">
        سازمان روانشناسی کار
      </h1>
      <div className="text-justify pt-5 ">
این یک متن آزمایشی است.این یک متن آزمایشی است.این یک متن آزمایشی است.
      </div>
    </div>
    <div className="bg-white">
      <MarqueeDemoVertical />
    </div>
</div>
</div>
    
</section>


  )
}
