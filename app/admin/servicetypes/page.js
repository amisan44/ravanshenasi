// app/admin/servicetypes/page.js
import ServiceTypeAdminList from '@/components/admin/ServiceTypeAdminList';

export default function AdminServiceTypesPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">مدیریت نوع سرویس‌ها</h1>
      <ServiceTypeAdminList />
    </main>
  );
}
