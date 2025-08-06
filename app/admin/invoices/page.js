// app/admin/invoices/page.js
import InvoicesAdminList from '@/components/admin/InvoicesAdminList';

export default function AdminInvoicesPage() {
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">مدیریت فاکتورها</h1>
      <InvoicesAdminList />
    </main>
  );
}
