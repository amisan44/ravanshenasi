// app/admin/layout.js
import Link from 'next/link';
//import '../styles/admin.css';  // اگر استایل اختصاصی دارید
import Sidebar from '@/components/layout/admin/sidebar';

export const metadata = {
  title: 'پنل ادمین',
  description: 'داشبورد مدیر',
};

export default function AdminLayout({ children }) {
  return (

        <div className="flex min-h-screen">
          
         <Sidebar/>
          {/* محتوا */}
          <div className="w-full pt-10 px-4 sm:px-6 md:px-8 lg:ps-72">
            {children}
          </div>
        </div>
  );
}
