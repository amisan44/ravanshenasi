// components/layout/MegaMenu.jsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { menuConfig } from './menuConfig'
import Islogin from './islogin.js'
import Image from 'next/image';


// یک کامپوننت ساده برای آیکون (می‌توانی SVG یا فونت‌آوسام جایگزین کنی)
function Icon({ name }) {
    return <span className="material-icons align-middle">{name}</span>
}

const homeItem = menuConfig[0]
const servicesItem = menuConfig[1]
const knowledge = menuConfig[2]
const contact = menuConfig[3]
const [
    homeConfig,
    servicesConfig,
    knowledgeConfig,
    contactconfig
] = menuConfig


export default function MegaMenu() {
    return (
        <nav
            className="relative max-w-[85rem] w-full mx-auto md:flex md:items-center md:justify-between md:gap-3 py-2 px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center gap-x-1">
                <Link className="flex-none font-semibold text-xl text-black focus:outline-none focus:opacity-80 dark:text-white"
                    href="#" aria-label="Brand">

                    <Image
                        src="/images/logo.svg"
                        alt="Radkanet Logo"
                        width={80}
                        height={50}
                        className="sm:w-[120px] sm:h-[50px] lg:w-[120px] lg:h-[50px]"
                        priority
                    />

                </Link>

                {/* Collapse Button */}
                <button type="button"
                    className="hs-collapse-toggle md:hidden relative size-9 flex justify-center items-center font-medium text-[11px] rounded-lg border border-gray-200 text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:border-neutral-700 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                    id="hs-header-base-collapse" aria-expanded="false" aria-controls="hs-header-base"
                    aria-label="Toggle navigation" data-hs-collapse="#hs-header-base">
                    <svg className="hs-collapse-open:hidden size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                        strokeLinejoin="round">
                        <line x1="3" x2="21" y1="6" y2="6" />
                        <line x1="3" x2="21" y1="12" y2="12" />
                        <line x1="3" x2="21" y1="18" y2="18" />
                    </svg>
                    <svg className="hs-collapse-open:block shrink-0 hidden size-4" xmlns="http://www.w3.org/2000/svg" width="24"
                        height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                        strokeLinejoin="round">
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                    </svg>
                    <span className="sr-only">Toggle navigation</span>
                </button>
                {/* End Collapse Button */}
            </div>

            {/* Collapse */}
            <div id="hs-header-base"
                className="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow md:block "
                aria-labelledby="hs-header-base-collapse">
                <div
                    className="overflow-hidden overflow-y-auto max-h-[75vh] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-neutral-700 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500">
                    <div className="py-2 md:py-0  flex flex-col md:flex-row md:items-center gap-0.5 md:gap-1">
                        <div className="grow">
                            <div className="flex flex-col md:flex-row md:justify-center md:items-center gap-0.5 md:gap-1">
                                <Link
                                    className="font-radkabold p-2 flex items-center text-sm bg-gray-100 text-gray-800 hover:bg-gray-100 rounded-lg focus:outline-none focus:bg-gray-100 dark:bg-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                                    href={homeItem.href} aria-current="page">
                                    <svg className="shrink-0 size-4 me-3 md:me-2 block md:hidden" xmlns="http://www.w3.org/2000/svg"
                                        width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                        strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                                        <path
                                            d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                    </svg>
                                    {homeItem.label}
                                </Link>

                                {/* Mega Menu */}
                                <div
                                    className="hs-dropdown sm:[--trigger:hover] [--strategy:static] md:[--strategy:absolute] [--adaptive:none] [--is-collapse:true] md:[--is-collapse:false] ">
                                    <button id="hs-header-base-mega-menu-domain" type="button"
                                        className="font-radkabold  hs-dropdown-toggle w-full p-2 flex items-center text-sm text-gray-800 hover:bg-gray-100 rounded-lg focus:outline-none focus:bg-gray-100 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                                        aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                                        <svg className="shrink-0 size-4 me-3 md:me-2 block md:hidden" xmlns="http://www.w3.org/2000/svg"
                                            width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                            strokeLinecap="round" strokeLinejoin="round">
                                            <path
                                                d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                        {servicesItem.label}
                                        <svg
                                            className="hs-dropdown-open:-rotate-180 md:hs-dropdown-open:rotate-0 duration-300 shrink-0 size-4 ms-auto md:ms-1"
                                            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                    </button>

                                    <div
                                        className="hs-dropdown-menu transition-[opacity,margin] duration-[0.1ms] md:duration-[150ms] hs-dropdown-open:opacity-100 opacity-0 absolute md:w-80 z-10 md:bg-white md:rounded-lg md:shadow-md before:absolute before:-top-10 before:start-0 before:w-full before:h-5 dark:md:bg-neutral-800 hidden"
                                         
                                        role="menu" aria-orientation="vertical" aria-labelledby="hs-header-base-mega-menu-domain">
                                        <div className="md:bg-white md:rounded-lg md:shadow-md dark:md:bg-neutral-800">
                                            {/* Grid */}
                                            <div className="py-1 md:p-2 md:grid md:grid-cols-1 lg:grid-cols-1 gap-4">
                                                <div className="flex flex-col">
                                                    {/* Link */}
                                                    <div className="p-3 flex gap-x-4 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 rounded-lg dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
                                                        <span className="material-symbols-outlined icon-megamenu icon-card-home">{servicesItem.submenu[0].icon}</span>
                                                        <div className="grow">
                                                            <Link href={servicesItem.submenu[0].href} className="font-radkabold text-[14px] text-gray-800 dark:text-neutral-200">
                                                                {servicesItem.submenu[0].label}
                                                            </Link>
                                                            <p className="font-radka text-[11px] text-gray-500 dark:text-neutral-500">
                                                                {servicesItem.submenu[0].description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    {/* End Link */}

                                                    {/* Link */}
                                                    <Link className="p-3 flex gap-x-4 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 rounded-lg dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                                                        href={servicesItem.submenu[1].href}>
                                                        <span className="material-symbols-outlined icon-megamenu icon-card-home">{servicesItem.submenu[1].icon}</span>
                                                        <div className="grow">
                                                            <p className="font-radkabold text-[14px] text-gray-800 dark:text-neutral-200">
                                                                {servicesItem.submenu[1].label}
                                                            </p>
                                                            <p className="font-radka text-[11px] text-gray-500 dark:text-neutral-500">
                                                                {servicesItem.submenu[1].description}
                                                            </p>
                                                        </div>
                                                    </Link>
                                                    {/* End Link */}

                                                    {/* Link */}
                                                    <Link className="p-3 flex gap-x-4 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 rounded-lg dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                                                        href={servicesItem.submenu[2].href}>
                                                        <span className="material-symbols-outlined icon-megamenu icon-card-home">{servicesItem.submenu[2].icon}</span>
                                                        <div className="grow">
                                                            <p className="font-radkabold text-[14px] text-gray-800 dark:text-neutral-200">
                                                                {servicesItem.submenu[2].label}
                                                            </p>
                                                            <p className="font-radka text-[11px] text-gray-500 dark:text-neutral-500">
                                                                {servicesItem.submenu[2].description}
                                                            </p>
                                                        </div>
                                                    </Link>
                                                    {/* End Link */}
                                                </div>
                                                {/* End Col */}


                                                {/* End Col */}
                                            </div>
                                            {/* End Grid */}
                                        </div>
                                    </div>
                                </div>
                                {/* End Mega Menu */}
         
                                {/* Mega Menu */}
                                <div
                                    className="hs-dropdown sm:[--trigger:hover] [--strategy:static] md:[--strategy:absolute] [--adaptive:none] [--is-collapse:true] md:[--is-collapse:false] ">
                                    <button id="hs-header-base-mega-menu-info" type="button"
                                        className="font-radkabold hs-dropdown-toggle w-full p-2 flex items-center text-sm text-gray-800 hover:bg-gray-100 rounded-lg focus:outline-none focus:bg-gray-100 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                                        aria-haspopup="menu" aria-expanded="false" aria-label="Mega Menu">
                                        <svg className="shrink-0 size-4 me-3 md:me-2 block md:hidden" xmlns="http://www.w3.org/2000/svg"
                                            width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                            strokeLinecap="round" strokeLinejoin="round">
                                            <path
                                                d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                        {knowledge.label}
                                        <svg
                                            className="hs-dropdown-open:-rotate-180 md:hs-dropdown-open:rotate-0 duration-300 shrink-0 size-4 ms-auto md:ms-1"
                                            xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                    </button>

                                    <div
                                        className="hs-dropdown-menu transition-[opacity,margin] duration-[0.1ms] md:duration-[150ms] hs-dropdown-open:opacity-100 opacity-0 relative md:w-80 hidden z-10 top-full md:bg-white md:rounded-lg md:shadow-md before:absolute before:-top-4 before:start-0 before:w-full before:h-5 dark:md:bg-neutral-800"
                                        role="menu" aria-orientation="vertical" aria-labelledby="hs-header-base-mega-menu-info">
                                        <div className="py-1 md:px-1 space-y-0.5">
                                            {/* Link */}
                                            <Link className="p-3 flex gap-x-4 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 rounded-lg dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                                                href={knowledge.submenu[0].href}>
                                                <span className="material-symbols-outlined icon-megamenu icon-megamenu icon-card-home">{knowledge.submenu[0].icon}</span>
                                                <div className="grow">
                                                    <span className="block font-semibold text-sm text-gray-800 dark:text-neutral-200">{knowledge.submenu[0].label}</span>
                                                    <p className="text-sm text-gray-500 dark:text-neutral-500">
                                                        {knowledge.submenu[0].description}
                                                    </p>
                                                </div>
                                            </Link>
                                            {/* End Link */}

                                            <div className="my-2 border-t border-gray-100 dark:border-neutral-800"></div>

                                            {/* Link */}
                                            <Link className="p-3 flex gap-x-4 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 rounded-lg dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                                                href={knowledge.submenu[1].href}>
                                                <span className="material-symbols-outlined icon-megamenu icon-card-home">{knowledge.submenu[1].icon}</span>
                                                <div className="grow">
                                                    <span className="block font-semibold text-sm text-gray-800 dark:text-neutral-200">تیکت <span
                                                        className="inline ms-1 font-medium text-xs bg-blue-600 text-white py-1 px-2 rounded-full">
                                                        {knowledge.submenu[1].label}
                                                    </span></span>
                                                    <p className="text-sm text-gray-500 dark:text-neutral-500">
                                                        {knowledge.submenu[1].description}
                                                    </p>
                                                </div>
                                            </Link>
                                            {/* End Link */}

                                            <div className="my-2 border-t border-gray-100 dark:border-neutral-800"></div>

                                            {/* Link */}
                                            <Link className="p-3 flex gap-x-4 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 rounded-lg dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                                                href={knowledge.submenu[2].href}>
                                                <span className="material-symbols-outlined icon-megamenu icon-card-home">{knowledge.submenu[2].icon}</span>
                                                <div className="grow">
                                                    <span className="block font-semibold text-sm text-gray-800 dark:text-neutral-200">{knowledge.submenu[2].label}</span>
                                                    <p className="text-sm text-gray-500 dark:text-neutral-500">
                                                        {knowledge.submenu[2].description}
                                                    </p>
                                                </div>
                                            </Link>
                                            {/* End Link */}
                                        </div>
                                    </div>
                                </div>
                                {/* End Mega Menu */}

                                <Link className="font-radkabold p-2 flex items-center text-sm text-gray-800 hover:bg-gray-100 rounded-lg focus:outline-none focus:bg-gray-100 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                                    href={contact.href}>
                                    <svg className="shrink-0 size-4 me-3 md:me-2 block md:hidden" xmlns="http://www.w3.org/2000/svg"
                                        width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                        strokeLinecap="round" strokeLinejoin="round">
                                        <path
                                            d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                                        <path d="M18 14h-8" />
                                        <path d="M15 18h-5" />
                                        <path d="M10 6h8v4h-8V6Z" />
                                    </svg>
                                    {contact.label}
                                </Link>
                            </div>
                        </div>

                        <div className="my-2 md:my-0 md:mx-2">
                            <div className="w-full h-px md:w-px md:h-4 bg-gray-100 md:bg-gray-300 dark:bg-neutral-700"></div>
                        </div>

                        {/* Button Group */}

                        {/* Dropdown */}




                        {/* End Dropdown */}


                        {/* End Button Group */}
                    </div>
                </div>

            </div>

            <Islogin />
            {/* End Collapse */}
        </nav>
    )
}
