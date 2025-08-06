// app/plans/linux/page.tsx
import PricingCards from '../../../components/services/PricingCards';
import LogoMarquee from "../../../components/logomarquee";


export default function LinuxPlansPage() {
  return (
    <>
      <div className="max-w-5xl mx-auto py-12 px-4 text-center">
        <h1 className="text-[18px] font-bold mb-8">پلنهای هاست وردپرس ایران</h1>
        <PricingCards serviceTypeId={4} />

        <div className="mt-20 py-3 flex items-center text-sm text-gray-800 before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-white dark:before:border-neutral-600 dark:after:border-neutral-600">
          درباره هاست لینوکس بیشتر بدانیم
        </div>

        <div className="mt-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h2 className="text-[16px] font-bold text-right mb-2">هاست وردپرس ایران: میزبانی بهینه برای وب‌سایت‌های وردپرسی شما
                </h2>
                <p className="text-[13px] text-gray-700 text-justify pt-3">
                  اگر وب‌سایتی با سیستم مدیریت محتوای وردپرس دارید یا قصد راه‌اندازی آن را دارید و مخاطبان اصلی شما در ایران هستند، هاست وردپرس ایران بهترین انتخاب برای شماست. این نوع هاستینگ به طور ویژه برای بهینه‌سازی عملکرد وب‌سایت‌های وردپرسی در داخل کشور طراحی شده و سرعت، پایداری و امنیت بالایی را ارائه می‌دهد.

                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="text-[16px] font-bold text-black-500 mb-2 text-right">چرا هاست وردپرس ایران انتخابی ایده‌آل است؟</h3>
                <p className="text-[13px] text-gray-700 text-justify pt-5">
                  <ul className="list-disc">
                    <li>
                      سرعت بالا برای کاربران ایرانی: سرورهای هاست وردپرس ایران در بهترین دیتاسنترهای داخلی کشور قرار دارند. این موقعیت مکانی باعث می‌شود که کاربران شما در ایران، با کمترین تأخیر (پینگ پایین) و بالاترین سرعت ممکن به وب‌سایت شما دسترسی پیدا کنند. این موضوع برای سئو و تجربه کاربری بسیار حائز اهمیت است.
                    </li>
                    <li>
                      پایداری و آپتایم بالا: با بهره‌گیری از زیرساخت‌های قدرتمند و پهنای باند داخلی، هاست وردپرس ایران آپتایم بسیار بالایی را تضمین می‌کند. این یعنی وب‌سایت شما همواره در دسترس بازدیدکنندگان خواهد بود و از قطع و وصل شدن‌های احتمالی جلوگیری می‌شود.
                    </li>
                    <li>
                      بهینه‌سازی شده برای وردپرس: سرورهای هاست وردپرس ایران به گونه‌ای پیکربندی شده‌اند که بهترین عملکرد را برای وردپرس ارائه دهند. این بهینه‌سازی شامل تنظیمات PHP، MySQL، و استفاده از کشینگ‌های پیشرفته مانند Redis یا Memcached است که سرعت لود صفحات شما را به طرز چشمگیری افزایش می‌دهد.
                    </li>
                    <li>
                      امنیت بومی و قوی: با توجه به قرار گرفتن سرورها در داخل کشور، نگرانی‌های مربوط به تحریم‌ها و محدودیت‌های بین‌المللی کمتر می‌شود. همچنین، دیتاسنترهای داخلی نیز از قوی‌ترین فایروال‌ها و پروتکل‌های امنیتی برای محافظت از داده‌های شما در برابر حملات سایبری استفاده می‌کنند.
                    </li>
                    <li>
                      پشتیبانی فنی فارسی‌زبان و متخصص: تیم پشتیبانی ما که متشکل از متخصصان وردپرس و هاستینگ است، به صورت ۲۴ ساعته و در تمامی روزهای هفته آماده پاسخگویی به سوالات و رفع مشکلات شما به زبان فارسی هستند. این پشتیبانی بومی، فرآیند حل مسائل را بسیار ساده‌تر و سریع‌تر می‌کند.
                    </li>
                    <li>
                      سازگاری کامل با افزونه‌ها و قالب‌های وردپرس: هاست وردپرس ایران، سازگاری کاملی با تمامی افزونه‌ها و قالب‌های محبوب وردپرس دارد. نیازی نیست نگران ناسازگاری یا کندی در عملکرد آن‌ها باشید.
                    </li>
                    <li>
                      بک‌آپ‌گیری منظم و خودکار: برای اطمینان خاطر شما، از وب‌سایتتان به صورت روزانه/هفتگی بک‌آپ گرفته می‌شود تا در صورت بروز هر مشکلی، اطلاعات شما قابل بازیابی باشند.
                    </li>
                  </ul>
                </p>

              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="text-[16px] font-bold text-black-500 mb-2 text-right">هاست وردپرس ایران برای چه کسانی مناسب است؟ </h3>
                <p className="text-[13px] text-gray-700 text-justify pt-5">
                  فروشگاه‌های اینترنتی: سرعت لود بالا برای کاربران داخلی، تجربه خریدی لذت‌بخش‌تر را فراهم می‌کند.
                  <ul className="list-disc">
                    <li>
                      وب‌سایت‌های خبری و مجلات آنلاین: محتوای شما با سرعت بالا به دست مخاطبان می‌رسد.
                    </li>
                    <li>
                      وبلاگ‌ها و وب‌سایت‌های شخصی: برای ارائه تجربه‌ای روان و بدون وقفه به خوانندگان.
                    </li>
                    <li>
                      وب‌سایت‌های شرکتی و خدماتی: برای نمایش حرفه‌ای کسب‌وکار شما به مشتریان داخلی.
                    </li>
                    <li>
                      توسعه‌دهندگان و طراحان وب: برای تست و اجرای پروژه‌های وردپرسی خود با بالاترین کارایی.
                    </li>
                    <li>
                      با انتخاب هاست وردپرس ایران از خدمات ما، قدمی مطمئن در مسیر موفقیت آنلاین خود بردارید. ما متعهد به ارائه بهترین کیفیت میزبانی و پشتیبانی برای وب‌سایت وردپرسی شما هستیم.
                    </li>
                  </ul>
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
                  هاست وردپرس ایران دقیقاً چیست و چه مزیتی برای وب‌سایت من دارد؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-one" className="hs-accordion-content w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-one">
                    <p className="text-gray-600 dark:text-neutral-400 text-[13px] text-justify">
                    هاست وردپرس ایران یک سرویس میزبانی وب تخصصی است که سرورهای آن در دیتاسنترهای داخل کشور قرار دارند و کاملاً برای سیستم مدیریت محتوای وردپرس بهینه شده است. مزیت اصلی آن این است که چون سرورها نزدیک به کاربران شما در ایران هستند، سرعت بارگذاری وب‌سایت شما به طرز چشمگیری افزایش می‌یابد. این موضوع نه تنها تجربه کاربری بهتری را فراهم می‌کند، بلکه از نظر سئو (SEO) نیز برای رتبه‌بندی وب‌سایت شما در نتایج جستجو اهمیت بالایی دارد.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-two">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-two">
                  سرعت هاست وردپرس ایران چقدر برای سئو وب‌سایتم مهم است؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-two" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-two">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                    سرعت وب‌سایت یک عامل حیاتی در سئو است. گوگل و سایر موتورهای جستجو به وب‌سایت‌هایی که سریع‌تر بارگذاری می‌شوند، رتبه بهتری می‌دهند. وقتی وب‌سایت شما با هاست وردپرس ایران سریع‌تر عمل کند، کاربران کمتر سایت را ترک می‌کنند (کاهش نرخ پرش) و زمان بیشتری را در سایت شما می‌گذرانند. این سیگنال‌ها به موتورهای جستجو نشان می‌دهد که وب‌سایت شما کیفیت بالایی دارد و منجر به رتبه‌بندی بهتر در نتایج جستجو خواهد شد.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-three">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-three">
                  آیا هاست وردپرس ایران از نظر امنیتی قابل اعتماد است؟ اطلاعات من در امان هستند؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-three" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-three">
                    <p className="text-gray-600 dark:text-neutral-400 text-justify text-[13px]">
                    بله، کاملاً. دیتاسنترهای داخلی که ما از آن‌ها استفاده می‌کنیم، دارای بالاترین استانداردهای امنیتی هستند. این شامل فایروال‌های پیشرفته، سیستم‌های تشخیص نفوذ و بک‌آپ‌گیری منظم و خودکار از تمامی اطلاعات وب‌سایت شماست. علاوه بر این، چون سرورها در داخل کشور هستند، کمتر تحت تأثیر تحریم‌های بین‌المللی یا محدودیت‌های خارجی قرار می‌گیرند. ما تمام تلاش خود را می‌کنیم تا اطلاعات شما را در محیطی امن و مطمئن حفظ کنیم.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                  اگر با وردپرس آشنایی کمی دارم، آیا تیم پشتیبانی شما به من کمک می‌کند؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                    قطعاً. تیم پشتیبانی ما متشکل از متخصصان با تجربه وردپرس است. حتی اگر در مورد نصب وردپرس، رفع خطاهای رایج، یا بهینه‌سازی وب‌سایتتان سوال یا مشکلی داشته باشید، می‌توانید روی کمک آن‌ها حساب کنید. پشتیبانی ما ۲۴/۷ و به زبان فارسی آماده راهنمایی و حل مشکلات شماست. هدف ما این است که شما بدون نگرانی، روی محتوای وب‌سایتتان تمرکز کنید.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                  آیا می‌توانم افزونه‌ها و قالب‌های دلخواهم را روی این هاست نصب کنم؟ مشکلی پیش نمی‌آید؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                    بله، هاست وردپرس ایران با تمامی افزونه‌ها و قالب‌های استاندارد وردپرس سازگاری کامل دارد. سرورهای ما به گونه‌ای پیکربندی شده‌اند که بهترین عملکرد را با طیف وسیعی از افزونه‌ها و قالب‌ها ارائه دهند. مگر اینکه افزونه یا قالبی بسیار نامتعارف یا سنگین باشد، در حالت عادی هیچ مشکلی در نصب و اجرای آن‌ها نخواهید داشت. در صورت بروز هرگونه مشکل نیز، تیم پشتیبانی ما آماده کمک‌رسانی است.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                  چه مقدار فضا و پهنای باند برای شروع وب‌سایت وردپرسی خود نیاز دارم؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                    مقدار فضای دیسک و پهنای باند مورد نیاز، بسته به نوع وب‌سایت شما متفاوت است:
<br/>
برای یک وبلاگ شخصی یا سایت شرکتی کوچک: پلن‌های پایه با ۲ تا ۵ گیگابایت فضا و پهنای باند معقول معمولاً کافی هستند.
<br/>
برای یک فروشگاه اینترنتی متوسط یا سایت خبری با بازدید بالا: به حداقل ۱۰ تا ۲۰ گیگابایت فضا و پهنای باند بیشتر نیاز خواهید داشت.
<br/>
بهترین کار این است که هنگام انتخاب پلن، نیازهای فعلی و رشد احتمالی وب‌سایتتان در آینده را در نظر بگیرید. همچنین، می‌توانید با مشاوران ما تماس بگیرید تا با توجه به نوع فعالیت وب‌سایتتان، بهترین پلن را به شما پیشنهاد دهند.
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
