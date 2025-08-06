'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

export default function IsLogin() {
    const pathname = usePathname();
    const { data: session } = useSession();
  
    const [cartCount, setCartCount] = useState(0);
  
    useEffect(() => {
      const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
      setCartCount(storedCart.length);
  
      const handleStorageChange = () => {
        const updatedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCartCount(updatedCart.length);
      };
  
      window.addEventListener('storage', handleStorageChange);
      return () => window.removeEventListener('storage', handleStorageChange);
    }, []);
  

  return (
    <>
    <Link href="/cart" className="size-9.5 relative flex justify-center items-center rounded-xl bg-white border border-gray-200 text-black hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:hover:bg-white/10 dark:text-white dark:hover:text-white dark:focus:text-white">
    <span className="material-symbols-outlined">shopping_bag</span>
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white w-5 h-5 flex items-center justify-center rounded-full">
          {cartCount}
        </span>
      )}
    </Link>

    </>

  );
}