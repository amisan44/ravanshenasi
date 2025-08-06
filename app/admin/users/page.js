// app/admin/users/page.js
import UsersAdminList from '@/components/admin/UsersAdminList';

export default function AdminUsersPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">مدیریت کاربران</h1>
      <UsersAdminList />
    </main>
  );
}
