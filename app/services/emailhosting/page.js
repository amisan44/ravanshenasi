// app/plans/linux/page.tsx
import PricingCards from '../../../components/services/PricingCards';
import LogoMarquee from "../../../components/logomarquee";


export default function LinuxPlansPage() {
  return (
    <>
      <div className="max-w-5xl mx-auto py-12 px-4 text-center">
        <h1 className="text-[18px] font-bold mb-8">پلنهای هاست ایمیل</h1>
        <PricingCards serviceTypeId={9} />

        <div className="mt-20 py-3 flex items-center text-sm text-gray-800 before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-white dark:before:border-neutral-600 dark:after:border-neutral-600">
          درباره هاست لینوکس بیشتر بدانیم
        </div>

        <div className="mt-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h2 className="text-[16px] font-bold text-right mb-2">
                  هاست وردپرس خارج از ایران: انتخابی قدرتمند برای وب‌سایت‌های وردپرسی با مخاطبان جهانی
                </h2>
                <p className="text-[13px] text-gray-700 text-justify pt-3">
                  اگر وب‌سایت وردپرسی دارید یا قصد راه‌اندازی آن را دارید و می‌خواهید مخاطبان جهانی را هدف قرار دهید یا به بالاترین سطح سرعت، پایداری و امنیت نیاز دارید، هاست وردپرس خارج از ایران بهترین راهکار برای شماست. این سرویس میزبانی، با استفاده از سرورهای پرسرعت در دیتاسنترهای معتبر بین‌المللی، تجربه‌ای بی‌نظیر از میزبانی وردپرس را برای شما به ارمغان می‌آورد.

                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="text-[16px] font-bold text-black-500 mb-2 text-right">
                  چرا هاست وردپرس خارج از ایران؟
                </h3>
                <div className="text-[13px] text-gray-700 text-justify pt-5">
                  <ul className="list-disc">
                    <li>
                      سرعت و عملکرد بی‌نظیر در سطح جهانی: سرورهای قدرتمند و به‌روز در دیتاسنترهای پیشرو در اروپا، آمریکا و آسیا، تضمین‌کننده بالاترین سرعت لود صفحات برای بازدیدکنندگان وب‌سایت شما در سراسر دنیا هستند. این مزیت به ویژه برای کسب‌وکارهای بین‌المللی و وب‌سایت‌هایی که ترافیک زیادی از خارج از ایران دارند، حیاتی است.
                    </li>
                    <li>
                      پایداری و آپتایم حداکثری: دیتاسنترهای بین‌المللی از زیرساخت‌های بسیار پیشرفته، منابع سخت‌افزاری قوی و سیستم‌های پشتیبان‌گیری قوی برخوردارند که منجر به آپتایم (زمان در دسترس بودن) ۹۹.۹٪ و حتی بالاتر می‌شود. این یعنی وب‌سایت شما تقریباً همیشه آنلاین و در دسترس خواهد بود.
                    </li>
                    <li>
                      بهینه‌سازی ویژه برای وردپرس: سرورهای ما به طور خاص برای بهترین عملکرد وردپرس پیکربندی شده‌اند. این شامل استفاده از وب‌سرورهای پرسرعت (مانند LiteSpeed)، نسخه‌های بهینه PHP، دیتابیس‌های MySQL پرسرعت و کشینگ پیشرفته (مانند Redis/Memcached) است که سرعت بارگذاری وب‌سایت وردپرسی شما را به شکل چشمگیری افزایش می‌دهد.
                    </li>
                    <li>
                      امنیت فوق‌العاده بالا: دیتاسنترهای بین‌المللی از پیشرفته‌ترین پروتکل‌ها و ابزارهای امنیتی برای حفاظت از داده‌های شما استفاده می‌کنند. فایروال‌های سخت‌افزاری، سیستم‌های تشخیص نفوذ (IDS/IPS)، محافظت در برابر حملات DDoS و بک‌آپ‌گیری‌های منظم، امنیت وب‌سایت شما را تضمین می‌کنند.
                    </li>
                    <li>
                      پشتیبانی از ترافیک بالا و مقیاس‌پذیری: با هاست وردپرس خارج از ایران، می‌توانید از پس ترافیک‌های بسیار بالا برآیید. همچنین، در صورت رشد وب‌سایت و افزایش نیاز به منابع، امکان ارتقاء آسان و سریع پلن میزبانی شما وجود دارد تا همیشه پاسخگوی نیازهای وب‌سایتتان باشید.

                    </li>
                    <li>
                      دسترسی به آخرین تکنولوژی‌ها: دیتاسنترهای بین‌المللی همواره از جدیدترین فناوری‌ها و سخت‌افزارها استفاده می‌کنند که این امر به شما امکان می‌دهد تا وب‌سایت وردپرسی خود را با بالاترین کیفیت و کارایی ممکن اجرا کنید.
                    </li>
                  </ul>
                </div>

              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="text-[16px] font-bold text-black-500 mb-2 text-right">
                  هاست وردپرس خارج از ایران برای چه کسانی مناسب است؟</h3>
                <div className="text-[13px] text-gray-700 text-justify pt-5">
                  <ul className="list-disc">
                    <li>
                      کسب‌وکارهای بین‌المللی و فروشگاه‌های آنلاین جهانی: برای جذب مشتریان از سراسر دنیا و ارائه تجربه خریدی روان و سریع.
                    </li>
                    <li>
                      وبلاگ‌نویسان و تولیدکنندگان محتوا با مخاطبان جهانی: برای اینکه محتوای شما به سرعت به دست خوانندگان در هر کجای دنیا برسد.
                    </li>
                    <li>
                      سایت‌های خبری و پورتال‌های بزرگ: که نیاز به پردازش حجم عظیمی از درخواست‌ها و ترافیک دارند.

                    </li>
                    <li>
                      توسعه‌دهندگان و آژانس‌های دیجیتال مارکتینگ: برای میزبانی پروژه‌های مشتریان خود با بالاترین استانداردهای جهانی.

                    </li>
                    <li>
                      هر وب‌سایت وردپرسی که به دنبال بهترین عملکرد و پایداری است: حتی اگر مخاطبان شما بیشتر داخلی هستند، سرعت و کیفیت هاست خارج از ایران می‌تواند تجربه کاربری و سئوی سایت شما را به طور چشمگیری ارتقا دهد.

                    </li>
                  </ul>
                  با انتخاب هاست وردپرس خارج از ایران از خدمات ما، وب‌سایت وردپرسی خود را در بهترین موقعیت برای رشد و موفقیت در بازار جهانی قرار دهید. ما متعهد به ارائه بالاترین کیفیت میزبانی و پشتیبانی حرفه‌ای به شما هستیم.


                </div>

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
                    چرا باید هاست وردپرس خارج از ایران را انتخاب کنم؟ چه مزیتی نسبت به هاست ایران دارد؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-one" className="hs-accordion-content w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-one">
                    <div className="text-gray-600 dark:text-neutral-400 text-[13px] text-justify">
                      اگر وب‌سایت شما مخاطبان بین‌المللی دارد یا به حداکثر سرعت، پایداری و امنیت نیاز دارید، هاست وردپرس خارج از ایران بهترین انتخاب است. سرورهای ما در دیتاسنترهای پیشرو جهانی (اروپا، آمریکا) قرار دارند. این باعث می‌شود:
                      <br />
                      سرعت بارگذاری فوق‌العاده بالا برای کاربران خارج از ایران و حتی در بسیاری موارد برای کاربران داخلی (به دلیل پهنای باند و زیرساخت قوی‌تر).
                      <br />
                      آپتایم (در دسترس بودن) بی‌نظیر، تا وب‌سایت شما همیشه آنلاین باشد.
                      <br />
                      امنیت بالاتر با استفاده از پیشرفته‌ترین پروتکل‌های جهانی.
                      <br />
                      پشتیبانی از ترافیک بسیار بالا و امکان مقیاس‌پذیری آسان.
                    </div>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-two">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-two">
                    آیا سرعت هاست خارج از ایران برای کاربران ایرانی کند نخواهد بود؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-two" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-two">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                      خیر، لزوماً اینطور نیست. با وجود اینکه سرورها خارج از ایران هستند، به دلیل زیرساخت‌های قوی دیتاسنترهای بین‌المللی و مسیرهای ارتباطی بهینه (Routing)، کاربران داخلی نیز معمولاً سرعت بسیار خوبی را تجربه می‌کنند. در بسیاری از موارد، حتی ممکن است سرعت دسترسی به هاست خارج از ایران (به دلیل کیفیت بالای شبکه و پهنای باند جهانی) بهتر از برخی هاست‌های داخلی باشد، به خصوص در ساعات اوج مصرف. اما اگر عمده مخاطبان شما صرفاً از داخل ایران هستند، بهتر است سرعت را در هر دو نوع هاست مقایسه و انتخاب کنید.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-three">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-three">
                    امنیت اطلاعات من در سرورهای خارج از کشور چگونه تضمین می‌شود؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-three" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-three">
                    <div className="text-gray-600 dark:text-neutral-400 text-justify text-[13px]">
                      دیتاسنترهایی که ما با آن‌ها همکاری می‌کنیم، دارای بالاترین استانداردهای امنیتی بین‌المللی هستند. این شامل:
                      <br />
                      فایروال‌های سخت‌افزاری و نرم‌افزاری قدرتمند.
                      <br />
                      سیستم‌های پیشرفته تشخیص و جلوگیری از نفوذ (IDS/IPS).
                      <br />
                      محافظت ۲۴/۷ در برابر حملات DDoS.
                      <br />
                      بک‌آپ‌گیری‌های منظم و خودکار از تمامی اطلاعات شما.
                      <br />
                      مانیتورینگ مداوم سرورها برای شناسایی هرگونه فعالیت مشکوک.
                      <br />
                      این تدابیر، امنیت داده‌های شما را در بالاترین سطح ممکن تضمین می‌کنند.
                    </div>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                    آیا این هاست برای وردپرس بهینه‌سازی شده است؟ چه تاثیری روی عملکرد سایتم دارد؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                    <div className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                      بله، سرورهای هاست وردپرس خارج از ایران ما به صورت ویژه و دقیق برای حداکثر کارایی وردپرس بهینه‌سازی شده‌اند. این بهینه‌سازی شامل:
                      <br />
                      استفاده از وب‌سرورهای پرسرعت (مثل LiteSpeed) که عملکرد وردپرس را به شدت افزایش می‌دهند.
                      <br />
                      پشتیبانی از جدیدترین نسخه‌های PHP (مانند PHP 8.x) که سرعت پردازش را بالا می‌برند.
                      <br />
                      کشینگ پیشرفته (مثل Redis یا Memcached) در سطح سرور که لود صفحات را بسیار سریع‌تر می‌کند.
                      <br />
                      تنظیمات دیتابیس MySQL/MariaDB برای بهترین پاسخگویی.
                      <br />
                      این بهینه‌سازی‌ها باعث می‌شود وب‌سایت وردپرسی شما با نهایت سرعت و روان اجرا شود و تجربه کاربری بی‌نقصی را برای بازدیدکنندگان فراهم آورد.
                    </div>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                  یا می‌توانم در آینده پلن هاستم را ارتقاء دهم؟ این کار چقدر زمان می‌برد؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
بله، قابلیت مقیاس‌پذیری (Scalability) یکی از مزایای مهم هاست وردپرس خارج از ایران است. هر زمان که وب‌سایت شما رشد کرد و نیاز به منابع (مانند فضای دیسک، پهنای باند، رم یا CPU) بیشتری داشتید، می‌توانید به راحتی و در کمترین زمان ممکن (معمولاً در چند دقیقه) پلن هاست خود را ارتقاء دهید. این کار معمولاً بدون هیچ‌گونه قطعی در وب‌سایت شما انجام می‌شود.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                    آیا برای انتقال وب‌سایت وردپرسی فعلی‌ام به هاست شما کمکی دریافت می‌کنم؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                     بله، تیم پشتیبانی متخصص ما آماده است تا فرآیند انتقال وب‌سایت وردپرسی فعلی شما را به صورت کاملاً رایگان و بدون هیچ‌گونه قطعی، برایتان انجام دهد. شما نیازی نیست نگران پیچیدگی‌های فنی انتقال باشید. کافیست اطلاعات لازم را در اختیار ما قرار دهید و ما بقیه کارها را انجام می‌دهیم تا وب‌سایت شما به صورت یکپارچه و بدون هیچ مشکلی به هاست جدید منتقل شود.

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
