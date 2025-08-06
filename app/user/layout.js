// app/admin/layout.js
import Link from 'next/link';
//import '../styles/admin.css';  // اگر استایل اختصاصی دارید
import Sidebar from '@/components/layout/user/sidebar';

export const metadata = {
  title: 'پنل کاربری',
  description: '',
};

export default function UserLayout({ children }) {
  return (
        <div className="flex min-h-screen bg-gray-50 text-gray-800">
          
         <Sidebar/>
          {/* محتوا */}
          <div className="w-full pt-10 px-4 sm:px-6 md:px-8 lg:ps-72">
            {children}
          </div>
        </div>
  );
}
