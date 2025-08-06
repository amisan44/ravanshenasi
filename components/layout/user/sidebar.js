// components/layout/user/sidebar.js
'use client'; // این دایرکتیو باید اولین خط باشد

import { useState } from 'react';
import LogoutButton from '@/components/LogoutButton'; // مسیر صحیح کامپوننت LogoutButton

export default function Sidebar() {
    // وضعیت برای مدیریت حالت جمع شده سایدبار
    const [isCollapsed, setIsCollapsed] = useState(false);

    // تابعی برای تغییر وضعیت جمع شده سایدبار
    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    // کلاس‌های مشترک برای لینک‌های ناوبری، تنظیم شده برای حالت جمع شده
    const linkClasses = `
        flex items-center py-2 px-2.5 text-sm text-gray-800 rounded-lg
        hover:bg-gray-100 focus:outline-none focus:bg-gray-100
        dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700 dark:text-neutral-200
        ${isCollapsed ? 'justify-center' : ''}
    `;

    // کلاس‌ها برای متن‌های داخل لینک‌ها، برای پنهان/نمایش دادن آن‌ها به صورت نرم
    const textClasses = `
        whitespace-nowrap overflow-hidden transition-all duration-300 text-[12px]
        ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}
    `;

    // کلاس‌ها برای آیکون‌های داخل لینک‌ها، تنظیم margin/مرکزیت
    const iconContainerClasses = `
        shrink-0 size-4 ${isCollapsed ? 'mx-auto' : 'me-3.5'}
    `;

    return (
        <>
            {/* کانتینر اصلی سایدبار */}
            <div
                id="hs-application-sidebar"
                className={`
                    hs-overlay [--auto-close:lg]
                    hs-overlay-open:translate-x-0
                    -translate-x-full transition-all duration-300 transform
                    ${isCollapsed ? 'w-[5rem]' : 'w-[16.25rem]'} h-full
                    hidden
                    fixed inset-y-0 start-0 z-60
                    bg-white border-e border-gray-200
                    lg:block lg:translate-x-0 lg:end-auto lg:bottom-0
                    dark:bg-neutral-800 dark:border-neutral-700
                `}
                role="dialog"
                aria-label="Sidebar"
            >
                <div className="relative flex flex-col h-full max-h-full">
                    {/* بخش لوگو و دکمه جمع/باز کردن */}
                    <div className={`px-6 pt-4 flex items-center ${isCollapsed ? 'justify-center' : ''}`}>
                        {/* لوگو */}
                        <a className={`flex-none rounded-xl text-xl inline-block font-semibold focus:outline-none focus:opacity-80 ${isCollapsed ? 'w-10 h-10' : 'w-28 h-auto'}`} href="#" aria-label="Preline">
                            {/* SVG برای لوگو. عرض آن با تگ 'a' والد مقیاس می‌شود. */}
                            <img className={`h-auto ${isCollapsed ? 'w-10' : ''} lg:w-[50px] lg:h-[25px]`}
                                width="116" height="32"
                                src="/images/logo.svg" />
                        </a>
                        {/* پایان لوگو */}

                        {/* دکمه جمع/باز کردن سایدبار */}
                        <button
                            type="button"
                            onClick={toggleSidebar}
                            className={`
                                ms-auto p-2 rounded-full text-gray-500 hover:bg-gray-100
                                focus:outline-none focus:ring-2 focus:ring-blue-500
                                dark:text-neutral-400 dark:hover:bg-neutral-700
                                block lg:block
                            `}
                            aria-label="Toggle sidebar"
                        >
                            {isCollapsed ? (
                                // آیکون برای باز کردن (فلش به راست)
                                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                                </svg>
                            ) : (
                                // آیکون برای جمع کردن (فلش به چپ)

                                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                </svg>
                            )}
                        </button>
                        {/* پایان دکمه جمع/باز کردن */}
                    </div>

                    {/* محتوا - لینک‌های ناوبری */}
                    <div className="h-full overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-neutral-700 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500">
                        <nav className="hs-accordion-group p-3 w-full flex flex-col flex-wrap" data-hs-accordion-always-open>
                            <ul className="flex flex-col space-y-1">
                                {/* لینک داشبورد */}
                                <li className="border-b border-gray-200">
                                    <a href="/user/dashboard" className={linkClasses}>
                                        <span className="material-symbols-outlined icon-card-home icon-sidebar-user">dashboard</span>
                                        <span className={textClasses}>داشبورد کاربری</span>
                                    </a>
                                </li>

                                {/* لینک سفارشات */}
                                <li className="border-b border-gray-200"><a href="/user/orders" className={linkClasses}>
                                    <span className="material-symbols-outlined icon-card-home icon-sidebar-user">order_approve</span>
                                    <span className={textClasses}>سفارشات</span>
                                </a></li>

                                {/* لینک فاکتورها */}
                                <li className="border-b border-gray-200"><a href="/user/invoices" className={linkClasses}>
                                    <span className="material-symbols-outlined icon-card-home icon-sidebar-user">receipt</span>
                                    <span className={textClasses}>فاکتورها</span>
                                </a></li>

                                {/* آکاردئون تیکت‌ها */}
                                <li className="hs-accordion border-b border-gray-200" id="projects-accordion">
                                    <button type="button" className={`hs-accordion-toggle w-full text-start flex items-center gap-x-3.5 py-2 px-2.5 text-sm text-gray-800 rounded-lg hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700 dark:text-neutral-200 ${isCollapsed ? 'justify-center' : ''}`} aria-expanded="true" aria-controls="projects-accordion-child">
                                        <span className="material-symbols-outlined icon-card-home icon-sidebar-user">chat</span>
                                        <span className={textClasses}>تیکتها</span>

                                        {/* فلش‌های آکاردئون - فقط در صورت عدم جمع شدن نمایش داده می‌شوند */}
                                        {!isCollapsed && (
                                            <>
                                                <svg className="hs-accordion-active:block ms-auto hidden size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                                                <svg className="hs-accordion-active:hidden ms-auto block size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                            </>
                                        )}
                                    </button>

                                    {/* محتوای فرزند آکاردئون - در صورت جمع شدن سایدبار پنهان می‌شود */}
                                    <div id="projects-accordion-child" className={`hs-accordion-content w-full overflow-hidden transition-[height] duration-300 ${isCollapsed ? 'hidden' : 'block'}`} role="region" aria-labelledby="projects-accordion">
                                        <ul className={`pt-1 space-y-1 ${isCollapsed ? 'ps-0 text-center' : 'ps-8'}`}>
                                            <li>
                                                <a href="/user/tickets" className={linkClasses}>
                                                    {/* برای آیتم‌های فرعی آیکون وجود ندارد، فقط متن */}
                                                    <span className={textClasses}>نمایش تیکتها</span>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="/user/tickets/new" className={linkClasses}>
                                                    <span className={textClasses}>تیکت جدید</span>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </li>

                                {/* لینک پروفایل */}
                                <li className="border-b border-gray-200"><a href="/user/profile" className={linkClasses}>
                                    <span className="material-symbols-outlined icon-card-home icon-sidebar-user">account_circle</span>
                                    <span className={textClasses}>پروفایل کاربر</span>
                                </a></li>

                                {/* دکمه خروج - داخل li قرار گرفته */}
                                <li className="mt-5">
                                    {/* وضعیت isCollapsed را به کامپوننت LogoutButton ارسال کنید */}
                                    <div className="mt-30">
                                    <LogoutButton isCollapsed={isCollapsed} />
                                    </div>
                                </li>
                            </ul>
                        </nav>
                    </div>
                    {/* پایان محتوا */}
                </div>
            </div>
            {/* پایان سایدبار */}
        </>
    );
}
