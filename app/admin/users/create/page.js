// app/admin/users/create/page.js
import AdminUserCreateForm from '@/components/admin/AdminUserCreateForm';

export default function AdminUserCreatePage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">ایجاد کاربر جدید</h1>
      <AdminUserCreateForm />
    </main>
  );
}
