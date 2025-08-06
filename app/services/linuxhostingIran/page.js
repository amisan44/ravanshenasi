// app/plans/linux/page.tsx
import PricingCards from '../../../components/services/PricingCards';
import LogoMarquee from "../../../components/logomarquee";


export default function LinuxPlansPage() {
  return (
    <>
    <div className="max-w-5xl mx-auto py-12 px-4 text-center">
      <h1 className="text-[18px] font-bold mb-8">پلنهای هاست لینوکس ایران</h1>
      <PricingCards serviceTypeId={2} />

      <div className="mt-20 py-3 flex items-center text-[14px] text-gray-800 before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-white dark:before:border-neutral-600 dark:after:border-neutral-600">
        درباره هاست لینوکس بیشتر بدانیم
      </div>

      <div className="mt-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-white rounded-lg p-4">
              <h2 className="text-[16] font-bold text-right mb-2">هاست لینوکس چیست ؟</h2>
              <p className="text-[12px] text-gray-700 text-justify pt-5">
                هاست لینوکس یکی از پرکاربردترین انواع هاستینگ در دنیا است که بر پایه سیستم عامل لینوکس طراحی شده و به‌خوبی با زبان‌های برنامه‌نویسی وب مانند PHP، Python، Perl و پایگاه داده‌های MySQL و PostgreSQL سازگار است. این نوع هاستینگ گزینه‌ای ایده‌آل برای توسعه‌دهندگان وب، طراحان سایت و مدیران وب‌سایت‌های شخصی یا تجاری است.
              </p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="text-2xl font-bold text-black-500 mb-2 text-right text-[16px]">چرا باید از هاست لینوکس استفاده کنید؟ </h3>
              <p className="text-lg text-gray-700 text-justify pt-5 text-[12px]">
                پشتیبانی از PHP و MySQL : تمامی سیستم‌عامل‌های لینوکس به‌صورت کامل از PHP و MySQL پشتیبانی می‌کنند.
                همراهی با CMS‌های معروف : وردپرس، جوملا، دروپال و دیگر سیستم‌های مدیریت محتوا به‌خوبی روی هاست لینوکس کار می‌کنند.
                هزینه مناسب : در مقایسه با هاست ویندوز، هاست لینوکس معمولاً ارزان‌تر است.
                پایداری و امنیت بالا : لینوکس به عنوان یک سیستم عامل محبوب و امن، عملکردی ثابت و قابل اطمینان در محیط‌های سرور فراهم می‌کند.
                رابط کاربری cPanel : اکثر هاست لینوکس‌ها از رابط کاربری معروف cPanel پشتیبانی می‌کنند که مدیریت سایت را برای کاربران مبتدی و حرفه‌ای بسیار ساده می‌کند.
              </p>

            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="text-[16px] font-bold text-black-500 mb-2 text-right">چه زمانی بهتر است از VPS لینوکس استفاده کنم؟</h3>
              <p className="text-[12px] text-gray-700 text-justify pt-5">
               اگر سایت شما به حدی پیشرفت کرده که هاست اشتراکی دیگر پاسخگو نیست، یا نیاز به کنترل کامل سرور دارید، VPS لینوکس گزینه مناسبی است. این نوع سرور به شما اجازه می‌دهد تمامی تنظیمات سیستم عامل و نرم‌افزارها را شخصاً مدیریت کنید.
              </p>

            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 py-3 flex items-center text-[14px] text-gray-800 before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-white dark:before:border-neutral-600 dark:after:border-neutral-600">
        پرسش و پاسخ
      </div>


      {/* FAQ */}
      <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto mt-5">
        {/* Grid */}
        <div className="grid md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <div className="max-w-xs">
              <h2 className="text-[25px] font-bold md:leading-tight dark:text-white">پاسخ به <br /> سوالات</h2>
              <p className="mt-1 hidden md:block text-gray-600 dark:text-neutral-400"></p>
            </div>
          </div>
          {/* End Col */}

          <div className="md:col-span-3">
            {/* Accordion */}
            <div className="hs-accordion-group divide-y divide-gray-200 dark:divide-neutral-700">
              <div className="hs-accordion pb-3 active" id="hs-basic-with-title-and-arrow-stretched-heading-one">
                <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-lg font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400 text-[14px]" aria-expanded="true" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-one">
                <div className='text-[16px]'>  آیا پشتیبانی فنی دارید؟</div>
                  <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                  <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                </button>
                <div id="hs-basic-with-title-and-arrow-stretched-collapse-one" className="hs-accordion-content w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-one">
                  <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                    بله، تیم پشتیبانی ما ۲۴ ساعته و ۷ روز هفته آماده پاسخگویی به سوالات فنی و غیرفنی شماست. شما می‌توانید از طریق تیکت، ایمیل، یا چت آنلاین با ما در ارتباط باشید.
                  </p>
                </div>
              </div>

              <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-two">
                <button className="hs-accordion-toggle text-[14px] group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-lg font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-two">
                 <div className='text-[16px]'>  آیا هاست لینوکس مناسب وردپرس است؟</div>
                  <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                  <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                </button>
                <div id="hs-basic-with-title-and-arrow-stretched-collapse-two" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-two">
                  <p className="text-gray-600 dark:text-neutral-400 text-right text-[12px]">
                    بله! هاست لینوکس بهترین گزینه برای نصب و مدیریت وردپرس است. تمامی ابزارهای لازم برای اجرای وردپرس (PHP، MySQL، phpMyAdmin و ...) در محیط لینوکس به‌خوبی پشتیبانی می‌شوند
                  </p>
                </div>
              </div>

              <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-three">
                <button className="hs-accordion-toggle text-[14px] group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-lg font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-three">
                <div className='text-[16px]'>   کنترل پنل استفاده شده در هاست چیست ؟</div>
                  <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                  <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                </button>
                <div id="hs-basic-with-title-and-arrow-stretched-collapse-three" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-three">
                  <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                    به صورت ترکیبی از دایرکت ادمین و سی پنل استفاده میشود.                  </p>
                </div>
              </div>

              <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                <button className="hs-accordion-toggle text-[14px] group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-lg font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                  <div className='text-[16px]'> آیا می‌توانم بعداً از هاست لینوکس به هاست ویندوز منتقل شوم؟</div>
                  <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                  <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                </button>
                <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                    بله، در صورت نیاز به تغییر محیط سرور، می‌توانید با کمک تیم پشتیبانی ما اقدام به انتقال دامنه و فایل‌های خود به هاست ویندوز کنید. البته توجه داشته باشید که تمامی ابزارها و کدهای شما باید با سیستم جدید سازگار باشند.

                  </p>
                </div>
              </div>

            </div>
            {/* End Accordion */}
          </div>
          {/* End Col */}
        </div>
        {/* End Grid */}
      </div>
      {/* End FAQ */}
      <div className="mt-20 mb-20 py-3 flex items-center text-sm text-gray-800 before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-white dark:before:border-neutral-600 dark:after:border-neutral-600">
      برخی از مشتریان ما
      </div>
      <LogoMarquee/>

    </div>
    </>
  );
}
