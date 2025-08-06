// app/admin/services/page.js
import ServicesAdminList from '@/components/admin/ServicesAdminList';

export default function AdminServicesPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">مدیریت سرویس‌ها</h1>
      <ServicesAdminList />
    </main>
  );
}
