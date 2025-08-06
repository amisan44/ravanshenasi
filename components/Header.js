// components/Header.js
'use client';
import Megamenu from '../components/layout/MegaMenu';


export default function Header() {

  return (
    <header
    className="flex flex-wrap  md:justify-start md:flex-nowrap z-50 w-full bg-white border-b border-gray-200 dark:bg-neutral-800 dark:border-neutral-700">
      {/* لوگو */}

      {/* مگامنو */}
      <Megamenu/>

    </header>
  );
}
