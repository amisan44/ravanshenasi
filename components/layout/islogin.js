'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';
import Cartcount from './cartcount';

export default function IsLogin() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [userData, setUserData] = useState(null);

  const toggleMenu = () => setIsOpen(!isOpen);
  const handleBlur = () => setTimeout(() => setIsOpen(false), 100);

  // گرفتن اطلاعات جدید از دیتابیس (از API)
  useEffect(() => {
    const fetchUser = async () => {
      if (status === 'authenticated') {
        try {
          const res = await fetch('/api/user/profile');
          const data = await res.json();
          setUserData(data);
        } catch (err) {
          console.error('خطا در گرفتن اطلاعات کاربر', err);
        }
      }
    };
    fetchUser();
  }, [status]);

  if (status === 'loading') return null;

  if (status === 'authenticated' && userData) {
    const photoUrl = userData.profile?.photoUrl || '/images/default-avatar.jpg';
    const userName = userData.name || userData.email;

    return (
      <div className="relative inline-block text-right sm:mt-5">
        <button
          type="button"
          onClick={toggleMenu}
          onBlur={handleBlur}
          className="hs-dropdown-toggle py-1 ps-1 pe-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-full border border-gray-200 bg-white text-gray-800 shadow-2xs hover:bg-gray-50 focus:outline-hidden focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800 dark:focus:bg-neutral-800"
        >
          <img className="size-9 rounded-full bg-gray-50 object-cover" src={photoUrl} alt="Avatar" />
          <span className="text-gray-600 font-medium truncate max-w-30 dark:text-neutral-400 text-[10px]">
            {userName}
          </span>
          <svg className="hs-dropdown-open:rotate-180 size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m6 9 6 6 6-6" /></svg>
        </button>

        <div className={`absolute left-1/2 -translate-x-1/2 w-40 mt-1 origin-top-left bg-white divide-y divide-gray-100 rounded-md shadow-lg transition duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          <div className="py-1">
            <div className="py-3 px-5 bg-gray-100 rounded-t-lg dark:bg-neutral-700">
              <p className="text-sm text-gray-500 dark:text-neutral-500 font-radka">خوش آمدید</p>
              <p className="text-[10px] font-medium text-gray-800 dark:text-neutral-200 font-radkabold">{userName}</p>
            </div>
            <div className="p-1.5 space-y-0.5">
              <Link href="/user/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">داشبورد</Link>
              <Link href="/user/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">پروفایل کاربری</Link>
              <Link href="/user/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">سفارشات</Link>
              <Link href="/user/invoices" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">فاکتورها</Link>
              <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">تیکت‌ها</Link>
            </div>
            <div>
              <LogoutButton />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center space-x-4 mt-5 sm:mt-5 lg:mt-0">
      <Link href="/auth/login" className="text-sm text-blue-600 hover:underline mt-2">ورود</Link>
      <Link href="/auth/register" className="text-sm text-blue-600 hover:underline mt-2">عضویت</Link>
      <Cartcount />
    </div>
  );
}
