// app/plans/linux/page.tsx
import PricingCards from '../../../components/services/PricingCards';
import LogoMarquee from "../../../components/logomarquee";


export default function LinuxPlansPage() {
  return (
    <>
      <div className="max-w-5xl mx-auto py-12 px-4 text-center">
        <h1 className="text-[18px] font-bold mb-8">پلنهای هاست لینوکس خارج از ایران</h1>
        <PricingCards serviceTypeId={3} />

        <div className="mt-20 py-3 flex items-center text-sm text-gray-800 before:flex-1 before:border-t before:border-gray-200 before:me-6 after:flex-1 after:border-t after:border-gray-200 after:ms-6 dark:text-white dark:before:border-neutral-600 dark:after:border-neutral-600">
          درباره هاست لینوکس بیشتر بدانیم
        </div>

        <div className="mt-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h2 className="text-[16px] font-bold text-right mb-2">هاست لینوکس خارج از ایران: انتخابی هوشمندانه برای سرعت و پایداری وب‌سایت شما </h2>
                <p className="text-[13px] text-gray-700 text-justify pt-3">
                  آیا به دنبال میزبانی قدرتمند و مطمئن برای وب‌سایت خود هستید که سرعت بالا و پایداری بی‌نظیری را ارائه دهد؟ هاست لینوکس خارج از ایران یکی از بهترین گزینه‌ها برای شماست. با انتخاب سرورهای قدرتمند و به‌روز در دیتاسنترهای پیشرو در کشورهای اروپایی و آمریکایی، می‌توانید تجربه کاربری بی‌نظیری را برای بازدیدکنندگان وب‌سایت خود فراهم کنید.

                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="text-[16px] font-bold text-black-500 mb-2 text-right">چرا هاست لینوکس خارج از ایران؟ </h3>
                <p className="text-[13px] text-gray-700 text-justify pt-5">
                  <ul className="list-disc">
                    <li>
                      سرعت و عملکرد فوق‌العاده: دیتاسنترهای خارج از کشور، با بهره‌گیری از زیرساخت‌های پیشرفته و پهنای باند بالا، تضمین‌کننده سرعت لود بسیار بالا برای وب‌سایت شما هستند. این موضوع به خصوص برای وب‌سایت‌هایی با ترافیک بالا یا وب‌سایت‌های بین‌المللی از اهمیت ویژه‌ای برخوردار است.
                    </li>
                    <li>
                      پایداری و آپتایم بالا: سرورهای خارج از ایران معمولاً دارای آپتایم (زمان در دسترس بودن) بسیار بالایی هستند. این یعنی وب‌سایت شما در اکثر مواقع بدون هیچ وقفه‌ای در دسترس خواهد بود که برای حفظ اعتبار کسب‌وکار شما حیاتی است.
                    </li>
                    <li>
                      پشتیبانی از انواع CMS و زبان‌های برنامه‌نویسی: هاست لینوکس به طور کامل از سیستم‌های مدیریت محتوا (CMS) محبوب مانند وردپرس، جوملا، دروپال و همچنین زبان‌های برنامه‌نویسی PHP، پایتون و پرل پشتیبانی می‌کند. این سازگاری گسترده به شما امکان می‌دهد تا هر نوع وب‌سایتی را با هر تکنولوژی که مد نظر دارید، راه‌اندازی کنید.
                    </li>
                    <li>
                      امنیت بالا: دیتاسنترهای معتبر خارجی، پروتکل‌های امنیتی بسیار قوی را برای حفاظت از داده‌های شما به کار می‌گیرند. این شامل فایروال‌های پیشرفته، سیستم‌های تشخیص نفوذ و بک‌آپ‌گیری منظم می‌شود.
                    </li>
                    <li>
                      منابع قدرتمند و مقیاس‌پذیری: با هاست لینوکس خارج از ایران، به منابع سخت‌افزاری قدرتمندی دسترسی خواهید داشت. همچنین، امکان ارتقاء آسان پلن میزبانی در آینده، به شما این اطمینان را می‌دهد که با رشد وب‌سایتتان، می‌توانید به راحتی منابع خود را افزایش دهید.
                    </li>
                    <li>
                      پشتیبانی فنی متخصص: تیم‌های پشتیبانی فنی ما به صورت 24/7 آماده ارائه خدمات و راهنمایی به شما هستند تا هرگونه مشکل احتمالی را در کمترین زمان ممکن برطرف کنند.
                    </li>
                  </ul>
                </p>

              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="text-[16px] font-bold text-black-500 mb-2 text-right">چه زمانی بهتر است از VPS لینوکس استفاده کنم؟</h3>
                <p className="text-[13px] text-gray-700 text-justify pt-5">
                  اگر سایت شما به حدی پیشرفت کرده که هاست اشتراکی دیگر پاسخگو نیست، یا نیاز به کنترل کامل سرور دارید، VPS لینوکس گزینه مناسبی است. این نوع سرور به شما اجازه می‌دهد تمامی تنظیمات سیستم عامل و نرم‌افزارها را شخصاً مدیریت کنید.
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
                    هاست لینوکس خارج از ایران چیست و چه تفاوتی با هاست ایران دارد؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-one" className="hs-accordion-content w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-one">
                    <p className="text-gray-600 dark:text-neutral-400 text-[13px] text-justify">
                      هاست لینوکس خارج از ایران به سرویس میزبانی وب اطلاق می‌شود که سرورهای آن در دیتاسنترهای کشورهای دیگری (معمولاً اروپایی و آمریکایی) قرار دارند. تفاوت اصلی آن با هاست ایران در محل فیزیکی سرورها است. سرورهای خارج از ایران به دلیل دسترسی به پهنای باند بین‌المللی بیشتر و زیرساخت‌های پیشرفته‌تر، معمولاً سرعت و پایداری بالاتری برای مخاطبان بین‌المللی ارائه می‌دهند. همچنین، این سرورها کمتر تحت تأثیر محدودیت‌های داخلی قرار می‌گیرند.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-two">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-two">
                    چرا باید هاست لینوکس خارج از ایران را انتخاب کنم؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-two" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-two">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">
                      انتخاب هاست لینوکس خارج از ایران مزایای زیادی دارد:
                      <ul className="list-disc">
                        <li>
                          سرعت بالا: دسترسی سریعتر به وب‌سایت شما برای کاربران خارج از ایران.
                        </li>
                        <li>
                          پایداری بیشتر: آپتایم بالاتر و قطعی کمتر به دلیل زیرساخت‌های قوی.
                        </li>
                        <li>
                          امنیت پیشرفته: بهره‌مندی از پروتکل‌های امنیتی روز دنیا در دیتاسنترهای معتبر.
                        </li>
                        <li>
                          پشتیبانی از انواع CMS: سازگاری کامل با وردپرس، جوملا، دروپال و...
                        </li>
                        <li>
                          منابع قدرتمند: دسترسی به سخت‌افزار به‌روز و مقیاس‌پذیری بالا.
                        </li>
                        <li>
                          این گزینه‌ها برای کسب‌وکارهای آنلاین، وب‌سایت‌های بین‌المللی، و توسعه‌دهندگانی که به دنبال عملکرد حداکثری هستند، ایده‌آل است.
                        </li>
                      </ul>

                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-three">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-three">
                    آیا استفاده از هاست خارج از ایران برای کاربران داخل ایران کندی ایجاد می‌کند؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-three" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-three">
                    <p className="text-gray-600 dark:text-neutral-400 text-justify text-[13px]">
                      هاست لینوکس خارج از ایران با طیف وسیعی از سیستم‌های مدیریت محتوا (CMS) و زبان‌های برنامه‌نویسی سازگار است. از جمله محبوب‌ترین آن‌ها می‌توان به:

                      <ul className="list-disc">
                        <li>
                          وردپرس (WordPress)
                        </li>
                        <li>
                          جوملا (Joomla)
                        </li>
                        <li>
                          دروپال (Drupal)
                        </li>
                        <li>
                          مجنتو (Magento)
                        </li>
                        <li>
                          پرستاشاپ (PrestaShop)
                        </li>
                        <li>
                          اوپن کارت (OpenCart)
                        </li>
                      </ul>
                      همچنین، این هاست از زبان‌های برنامه‌نویسی مانند PHP، پایتون (Python)، پرل (Perl) و دیتابیس‌های MySQL به خوبی پشتیبانی می‌کند.
                    </p>
                  </div>
                </div>

                <div className="hs-accordion pt-6 pb-3" id="hs-basic-with-title-and-arrow-stretched-heading-four">
                  <button className="hs-accordion-toggle group pb-3 inline-flex items-center justify-between gap-x-3 w-full md:text-[15px] font-semibold text-start text-gray-800 rounded-lg transition hover:text-gray-500 focus:outline-hidden focus:text-gray-500 dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400" aria-expanded="false" aria-controls="hs-basic-with-title-and-arrow-stretched-collapse-four">
                    آیا اطلاعات وب‌سایت من در هاست خارج از ایران امن خواهد بود؟
                    <svg className="hs-accordion-active:hidden block shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    <svg className="hs-accordion-active:block hidden shrink-0 size-5 text-gray-600 group-hover:text-gray-500 dark:text-neutral-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                  </button>
                  <div id="hs-basic-with-title-and-arrow-stretched-collapse-four" className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300" role="region" aria-labelledby="hs-basic-with-title-and-arrow-stretched-heading-four">
                    <p className="text-gray-600 dark:text-neutral-400 text-right text-[13px]">

                      بله، دیتاسنترهای معتبر خارجی که ما با آن‌ها همکاری می‌کنیم، بالاترین استانداردهای امنیتی را رعایت می‌کنند. این شامل:
                      <ul className="list-disc">
                        <li>
                          فایروال‌های قدرتمند و سیستم‌های تشخیص نفوذ (IDS/IPS)
                        </li>
                        <li>
                          بک‌آپ‌گیری منظم و خودکار از اطلاعات شما
                        </li>
                        <li>
                          مانیتورینگ ۲۴/۷ برای شناسایی و رفع تهدیدات امنیتی
                        </li>
                        <li>
                          استفاده از گواهی‌های SSL برای رمزنگاری داده‌ها
                        </li>
                        <li>
                          ما نیز در کنار تدابیر امنیتی دیتاسنتر، اقدامات لازم را برای حفظ امنیت اطلاعات شما انجام می‌دهیم.
                        </li>
                      </ul>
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
