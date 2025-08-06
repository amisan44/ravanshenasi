// app/plans/linux/page.tsx
import PricingCards from '../../../components/services/PricingCards';
import LogoMarquee from "../../../components/logomarquee";


export default function LinuxPlansPage() {
  return (
    <>
      <div className="max-w-5xl mx-auto py-12 px-4 text-center">
        <h1 className="text-[18px] font-bold mb-8">پلنهای هاست دانلود</h1>
        <PricingCards serviceTypeId={8} />

        <div className="mt-20 py-3 flex items-center text-sm text-gray-800 before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-white dark:before:border-neutral-600 dark:after:border-neutral-600">
          درباره هاست دانلود بیشتر بدانیم
        </div>

        <div className="mt-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h2 className="text-[16px] font-bold text-right mb-2">
                  هاست دانلود (آپلود و دانلود): میزبانی اختصاصی برای فایل‌های حجیم شما
                </h2>
                <p className="text-[13px] text-gray-700 text-justify pt-3">
                  آیا به دنبال یک راهکار قدرتمند و مطمئن برای آپلود، ذخیره‌سازی و ارائه فایل‌های حجیم خود هستید؟ هاست دانلود (آپلود و دانلود) دقیقاً همان چیزی است که نیاز دارید! این سرویس میزبانی، به طور ویژه برای وب‌س‌ایت‌ها و کاربرانی طراحی شده که با حجم بالایی از فایل‌ها سروکار دارند و می‌خواهند این فایل‌ها را با بالاترین سرعت، پایداری و امنیت در اختیار کاربران خود قرار دهند.

                  برخلاف هاست‌های معمولی که برای میزبانی وب‌سایت و فایل‌های کم‌حجم مناسب هستند، هاست دانلود با تمرکز بر نیازهای فایل‌های بزرگ و پرترافیک، تمامی محدودیت‌ها را برطرف می‌کند و تجربه‌ای بی‌نظیر از آپلود و دانلود را فراهم می‌آورد.

                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="text-[16px] font-bold text-black-500 mb-2 text-right">
                  چرا هاست دانلود (آپلود و دانلود) را انتخاب کنید؟
                </h3>
                <p className="text-[13px] text-gray-700 text-justify pt-5">
                  <ul className="list-disc">
                    <li>
                      پهنای باند نامحدود یا بسیار بالا: مهم‌ترین ویژگی این سرویس، ارائه پهنای باند گسترده و بدون محدودیت است. این یعنی کاربران شما می‌توانند به صورت همزمان و بدون نگرانی از افت سرعت یا اتمام ترافیک، فایل‌های شما را دانلود کنند. این قابلیت برای وب‌سایت‌های پربازدید با فایل‌های حجیم حیاتی است.
                    </li>
                    <li>
                      فضای ذخیره‌سازی عظیم: با پلن‌هایی که از گیگابایت‌ها تا ترابایت‌ها فضای دیسک را ارائه می‌دهند، دیگر نگران کمبود جا برای آرشیو عظیم فایل‌های خود نخواهید بود. این فضا به شما امکان می‌دهد تا هر نوع فایلی، از فیلم و سریال گرفته تا نرم‌افزار و بازی، را ذخیره و ارائه دهید.

                    </li>
                    <li>
                      سرعت آپلود و دانلود فوق‌العاده: سرورهای هاست دانلود بر روی سخت‌افزارهای قدرتمند و پورت‌های شبکه پرسرعت (۱ گیگابیت یا ۱۰ گیگابیت) راه‌اندازی شده‌اند. این به معنای بالاترین سرعت ممکن برای آپلود فایل‌های شما و دانلود آن‌ها توسط کاربران است.
                    </li>
                    <li>
                      پایداری و آپتایم بی‌نظیر: برای یک وب‌سایت دانلود، همواره در دسترس بودن فایل‌ها و سرور بسیار مهم است. هاست دانلود با بهره‌گیری از زیرساخت‌های قوی، مانیتورینگ ۲۴ ساعته و سیستم‌های پشتیبان‌گیری پیشرفته، پایداری و آپتایم حداکثری را تضمین می‌کند.


                    </li>
                    <li>
                      امنیت پیشرفته فایل‌ها: فایل‌های شما ارزشمند هستند و ما امنیت آن‌ها را جدی می‌گیریم. هاست دانلود با استفاده از سیستم‌های امنیتی پیشرفته، فایروال‌ها و بک‌آپ‌گیری منظم، از اطلاعات شما در برابر دسترسی‌های غیرمجاز، حملات سایبری و از دست رفتن داده‌ها محافظت می‌کند.

                    </li>
                    <li>
                      کاهش فشار بر هاست اصلی وب‌سایت: با انتقال فایل‌های حجیم به هاست دانلود، فشار از روی هاست اصلی وب‌سایت شما (که معمولاً برای میزبانی هسته سایت، دیتابیس و محتوای سبک‌تر است) برداشته می‌شود. این امر به بهبود عملکرد کلی وب‌سایت، افزایش سرعت بارگذاری صفحات و پایداری بیشتر آن کمک شایانی می‌کند.
                    </li>
                    <li>
                      مدیریت آسان فایل‌ها: دسترسی از طریق پروتکل‌های استاندارد مانند FTP و پنل‌های کاربری آسان، مدیریت، آپلود، حذف و سازماندهی فایل‌های شما را بسیار ساده می‌کند.
                    </li>
                  </ul>
                </p>

              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="text-[16px] font-bold text-black-500 mb-2 text-right">
                  هاست دانلود (آپلود و دانلود) برای چه کسانی مناسب است؟
                </h3>
                <p className="text-[13px] text-gray-700 text-justify pt-5">
                  <ul className="list-disc">
                    <li>
                      وب‌سایت‌های دانلود فیلم، سریال، انیمیشن و موسیقی: برای ارائه آرشیوی عظیم و امکان دانلود سریع برای کاربران.
                    </li>
                    <li>
                      وب‌سایت‌های دانلود نرم‌افزار، بازی و درایور: برای کاربران که به دنبال فایل‌های نصبی سنگین و به‌روز هستند.


                    </li>
                    <li>

                      آموزشگاه‌های آنلاین، وب‌سایت‌های آموزشی و پلتفرم‌های محتوایی: برای میزبانی ویدئوهای آموزشی، پادکست‌ها، فایل‌های درسی حجیم و دوره‌های آنلاین.


                    </li>
                    <li>
                      شرکت‌ها و سازمان‌ها: برای به اشتراک‌گذاری فایل‌های بزرگ، اسناد و آرشیوهای اطلاعاتی با کارمندان، شرکا یا مشتریان.



                    </li>
                    <li>
                      عکاسان، گرافیست‌ها و طراحان: برای ارائه فایل‌های با کیفیت بالا (مانند عکس‌های RAW، پروژه‌های گرافیکی و ویدئوهای HD) به مشتریان.

                    </li>
                    <li>
                      هر وب‌سایتی که به طور منظم حجم زیادی از فایل‌های قابل دانلود را ارائه می‌دهد.
                    </li>
                  </ul>
                  با انتخاب هاست دانلود (آپلود و دانلود) از خدمات ما، به کاربران خود تجربه‌ای بی‌نظیر از دسترسی سریع و مطمئن به فایل‌ها ارائه دهید و وب‌سایت خود را به مرکزی قدرتمند برای توزیع محتوای دیجیتال تبدیل کنید. ما بهترین راهکارها را برای میزبانی فایل‌های حجیم شما ارائه می‌دهیم.

                </p>

              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 py-3 flex items-center text-[13px] text-gray-800 before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-white dark:before:border-neutral-600 dark:after:border-neutral-600">
          پرسش و پاسخ
        </div>


        {/* FAQ */}
        <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto mt-5">
          {/* Grid */}
          <div className="grid md:grid-cols-5 gap-10">
            <div className="md:col-span-2">
              <div className="max-w-xs">
                <h2 className="text-2xl font-bold md:text-4xl md:leading-tight dark:text-white">پاسخ به <br /> سوالات</h2>
                <p className="mt-1 hidden md:block text-gray-600 dark:text-neutral-400"></p>
              </div>
            </div>
            {/* End Col */}

            <div className="md:col-span-3">
              {/* Accordion */}
              <div className="hs-accordion-group divide-y divide-gray-200 dark:divide-neutral-700">
                <div className="hs-accordion pb-3 active" id="hs-basic-with-title-and-arrow-stretched-heading-one">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="true" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-one">
                    هاست دانلود دقیقاً چیست و چه تفاوتی با هاست معمولی وب‌سایت دارد؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-one" className="hs-accordion-content w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-one">
                    <p className="text-gray-600 dark:text-neutral-400 text-[13px] text-justify">
                      هاست دانلود یک سرویس میزبانی تخصصی است که به طور ویژه برای ذخیره‌سازی و ارائه فایل‌های حجیم و پربازدید (مانند فیلم، نرم‌افزار، بازی و...) طراحی شده است. تفاوت اصلی آن با هاست معمولی وب‌سایت (که برای میزبانی هسته سایت، دیتابیس و محتوای سبک‌تر استفاده می‌شود) در میزان پهنای باند، فضای دیسک و بهینه‌سازی سرور است. هاست دانلود پهنای باند بسیار بالا (اغلب نامحدود) و فضای ذخیره‌سازی عظیمی را ارائه می‌دهد تا فایل‌های شما با سرعت و پایداری بالا در دسترس باشند، در حالی که هاست معمولی محدودیت‌های بیشتری در این زمینه‌ها دارد.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-two">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-two">
                    آیا می‌توانم وب‌سایت اصلی خود را هم روی هاست دانلود قرار دهم؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-two" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-two">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                      خیر. هاست دانلود برای میزبانی فایل‌ها بهینه شده است، و امکان ساخت دیتابیس وجود ندارد.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-three">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-three">
                    سرعت آپلود و دانلود فایل‌ها در این هاست چقدر است؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-three" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-three">
                    <p className="text-gray-600 dark:text-neutral-400 text-justify text-[13px]">
                      سرعت آپلود و دانلود در هاست دانلود بسیار بالاست. سرورهای ما به پورت‌های شبکه ۱ گیگابیت یا ۱۰ گیگابیت متصل هستند. این یعنی شما می‌توانید فایل‌های خود را با نهایت سرعت اینترنت خود آپلود کنید و کاربران شما نیز می‌توانند فایل‌ها را با بالاترین سرعت ممکن اینترنت خود دانلود کنند. این ویژگی برای وب‌سایت‌های دانلود که سرعت، عامل کلیدی رضایت کاربر است، بسیار مهم است.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                    آیا می‌توانم از طریق FTP به هاست دانلود دسترسی داشته باشم و فایل‌هایم را مدیریت کنم؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                      بله، قطعاً. تمامی پلن‌های هاست دانلود ما امکان دسترسی کامل از طریق پروتکل FTP (File Transfer Protocol) را فراهم می‌کنند. این به شما امکان می‌دهد تا به راحتی و با استفاده از نرم‌افزارهای FTP (مانند FileZilla)، فایل‌های خود را آپلود، دانلود، حذف و سازماندهی کنید. همچنین، پنل‌های کاربری آسان نیز برای مدیریت فایل‌ها در دسترس خواهند بود.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                    اگر حجم فایل‌هایم خیلی زیاد شود، آیا می‌توانم پلن هاست دانلود خود را ارتقاء دهم؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                      بله، قابلیت مقیاس‌پذیری (Scalability) یکی از مزایای مهم هاست دانلود است. هر زمان که نیاز به فضای دیسک یا پهنای باند بیشتری داشتید، می‌توانید به راحتی و در کمترین زمان ممکن (معمولاً در چند دقیقه) پلن هاست دانلود خود را ارتقاء دهید. این کار معمولاً بدون هیچ‌گونه قطعی در دسترسی به فایل‌های شما انجام می‌شود.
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
        <LogoMarquee />

      </div>
    </>
  );
}
