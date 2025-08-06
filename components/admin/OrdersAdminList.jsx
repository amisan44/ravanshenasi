// components/admin/OrdersAdminList.jsx
'use client';

import { useEffect, useState } from 'react';
import OrderNoteModal from './OrderNoteModal'; // ایمپورت کامپوننت مودال اطلاعات محرمانه

// کامپوننت مودال تأیید سفارشی
function ConfirmationModal({ message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm text-center">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">تأیید عملیات</h3>
        <p className="mb-6 text-gray-700">{message}</p>
        <div className="flex justify-center gap-3 mt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition-colors duration-200"
          >
            انصراف
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200"
          >
            تأیید
          </button>
        </div>
      </div>
    </div>
  );
}

// کامپوننت اصلی OrdersAdminList
export default function OrdersAdminList() {
  const [orders, setOrders] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(totalCount / pageSize);

  // وضعیت‌های مربوط به مودال ویرایش سفارش
  const [editingOrder, setEditingOrder] = useState(null);
  const [editErrorMessage, setEditErrorMessage] = useState(null);

  // وضعیت‌های مربوط به مودال تأیید حذف
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [orderIdToDelete, setOrderIdToDelete] = useState(null);

  // وضعیت‌های مربوط به مودال اطلاعات محرمانه (Order Note)
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [selectedOrderIdForNote, setSelectedOrderIdForNote] = useState(null);


  // تابع برای واکشی لیست سفارشات از API
  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/admin/orders?page=${currentPage}&size=${pageSize}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const { orders, totalCount } = await response.json();
      setOrders(orders);
      setTotalCount(totalCount);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      // می‌توانید یک پیام خطا به کاربر نمایش دهید
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [currentPage]); // با تغییر صفحه، لیست سفارشات را مجدداً بارگذاری کن

  // مدیریت عملیات حذف سفارش
  const confirmDelete = (id) => {
    setOrderIdToDelete(id);
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirmed = async () => {
    if (orderIdToDelete) {
      try {
        const response = await fetch(`/api/admin/orders/${orderIdToDelete}`, { method: 'DELETE' });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        fetchOrders(); // رفرش لیست پس از حذف موفقیت‌آمیز
      } catch (error) {
        console.error("Failed to delete order:", error);
        // نمایش پیام خطا به کاربر
      } finally {
        setShowDeleteConfirm(false);
        setOrderIdToDelete(null);
      }
    }
  };

  const handleDeleteCancelled = () => {
    setShowDeleteConfirm(false);
    setOrderIdToDelete(null);
  };

  // مدیریت عملیات ویرایش سفارش
  const openEditModal = (order) => {
    // تبدیل serviceDetails (که احتمالا یک شیء است) به رشته JSON برای نمایش در textarea
    setEditingOrder({ 
      ...order, 
      serviceDetails: order.serviceDetails ? JSON.stringify(order.serviceDetails, null, 2) : '' 
    });
    setEditErrorMessage(null); // پاک کردن خطاهای قبلی
  };

  const handleSubmitEdit = async (event) => {
    event.preventDefault();
    setEditErrorMessage(null); // پاک کردن خطاهای قبلی

    if (!editingOrder) return;

    const { id, serviceTypeId, price, period, status } = editingOrder;
    let parsedServiceDetails;

    // تلاش برای پارس کردن serviceDetails از رشته به شیء JSON
    try {
      parsedServiceDetails = editingOrder.serviceDetails 
        ? JSON.parse(editingOrder.serviceDetails) 
        : null;
    } catch (error) {
      setEditErrorMessage('خطا: مشخصات سرویس باید فرمت JSON معتبر داشته باشد.');
      return;
    }

    try {
      const response = await fetch(`/api/admin/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          serviceTypeId: serviceTypeId, 
          price: price, 
          period: period, 
          status: status, 
          serviceDetails: parsedServiceDetails // ارسال شیء JSON به بک‌اند
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      setEditingOrder(null); // بستن مودال
      fetchOrders(); // رفرش لیست
    } catch (error) {
      console.error("Failed to update order:", error);
      setEditErrorMessage('خطا در ذخیره سفارش. لطفا دوباره تلاش کنید.');
    }
  };

  // مدیریت عملیات مودال اطلاعات محرمانه
  const openNoteModal = (orderId) => {
    setSelectedOrderIdForNote(orderId);
    setShowNoteModal(true);
  };

  const closeNoteModal = () => {
    setShowNoteModal(false);
    setSelectedOrderIdForNote(null);
  };

  const handleNoteSaveSuccess = () => {
    fetchOrders(); // رفرش لیست سفارشات برای اطمینان از به روز بودن داده‌ها
    closeNoteModal(); // بستن مودال پس از ذخیره
  };

  if (isLoading) {
    return <p className="text-center py-6 text-gray-700">در حال بارگذاری اطلاعات...</p>;
  }

  return (
    <>
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-200">
              <th className="px-3 py-3 text-right text-sm font-semibold text-gray-700">#</th>
              <th className="px-3 py-3 text-right text-sm font-semibold text-gray-700">کاربر</th>
              <th className="px-3 py-3 text-right text-sm font-semibold text-gray-700">سرویس</th>
              <th className="px-3 py-3 text-right text-sm font-semibold text-gray-700">مشخصات سرویس</th>
              <th className="px-3 py-3 text-right text-sm font-semibold text-gray-700">قیمت</th>
              <th className="px-3 py-3 text-right text-sm font-semibold text-gray-700">دوره</th>
              <th className="px-3 py-3 text-right text-sm font-semibold text-gray-700">وضعیت</th>
              <th className="px-3 py-3 text-right text-sm font-semibold text-gray-700">تاریخ</th>
              <th className="px-3 py-3 text-center text-sm font-semibold text-gray-700">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="9" className="px-4 py-6 text-center text-gray-500 border-t">
                  هیچ سفارشی یافت نشد.
                </td>
              </tr>
            ) : (
              orders.map(order => (
                <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-3 py-3 text-right text-sm text-gray-800">{order.id}</td>
                  <td className="px-3 py-3 text-right text-sm text-gray-800">{order.user?.name || '—'}</td>
                  <td className="px-3 py-3 text-right text-sm text-gray-800">{order.serviceType?.name || '—'}</td>
                  <td className="px-3 py-3 text-right text-sm text-gray-800 max-w-[200px] overflow-hidden">
                    {/* نمایش serviceDetails به صورت JSON خوانا و قابل پیمایش */}
                    <pre className="whitespace-pre-wrap text-xs text-gray-600">
                      {order.serviceDetails ? JSON.stringify(order.serviceDetails, null, 2) : '—'}
                    </pre>
                  </td>
                  <td className="px-3 py-3 text-right text-sm text-gray-800">{order.price.toLocaleString()}</td>
                  <td className="px-3 py-3 text-right text-sm text-gray-800">{order.period}</td>
                  <td className="px-3 py-3 text-right text-sm text-gray-800">{order.status}</td>
                  <td className="px-3 py-3 text-right text-sm text-gray-800">
                    {new Date(order.createdAt).toLocaleDateString('fa-IR')}
                  </td>
                  <td className="px-3 py-3 text-center space-y-2">
                    <button
                      onClick={() => openEditModal(order)}
                      className="block w-full px-2 py-1 bg-green-600 text-white rounded-md hover:bg-green-500 transition-colors duration-200 text-xs"
                    >
                      ویرایش سفارش
                    </button>
                    <button
                      onClick={() => confirmDelete(order.id)}
                      className="block w-full px-2 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-200 text-xs"
                    >
                      حذف سفارش
                    </button>
                    <button
                      onClick={() => openNoteModal(order.id)}
                      className="block w-full px-2 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 text-xs"
                    >
                      اطلاعات محرمانه
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* بخش صفحه‌بندی */}
      <div className="flex justify-center items-center space-x-3 mt-6 text-gray-700">
        <button
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-50 hover:bg-gray-300 transition-colors duration-200"
        >
          قبلی
        </button>
        <span>صفحه {currentPage} از {totalPages}</span>
        <button
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-200 rounded-md disabled:opacity-50 hover:bg-gray-300 transition-colors duration-200"
        >
          بعدی
        </button>
      </div>

      {/* مودال ویرایش سفارش */}
      {editingOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleSubmitEdit}
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md overflow-y-auto max-h-[90vh]"
          >
            <h2 className="text-xl font-bold mb-4 text-gray-800">ویرایش سفارش #{editingOrder.id}</h2>
            
            {editErrorMessage && (
              <p className="text-red-500 text-sm mb-4">{editErrorMessage}</p>
            )}

            <div className="mb-4">
              <label htmlFor="serviceTypeId" className="block text-sm font-medium text-gray-700 mb-1">Service Type ID</label>
              <input
                type="number"
                id="serviceTypeId"
                value={editingOrder.serviceTypeId || ''}
                onChange={e => setEditingOrder(s => ({ ...s, serviceTypeId: +e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">قیمت (تومان)</label>
              <input
                type="number"
                id="price"
                value={editingOrder.price || ''}
                onChange={e => setEditingOrder(s => ({ ...s, price: +e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="period" className="block text-sm font-medium text-gray-700 mb-1">دوره (ماه)</label>
              <input
                type="number"
                id="period"
                value={editingOrder.period || ''}
                onChange={e => setEditingOrder(s => ({ ...s, period: +e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">وضعیت</label>
              <select
                id="status"
                value={editingOrder.status || 'pending'}
                onChange={e => setEditingOrder(s => ({ ...s, status: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="pending">در انتظار</option>
                <option value="paid">پرداخت شده</option>
                <option value="cancelled">لغو شده</option>
              </select>
            </div>

            {/* فیلد serviceDetails */}
            <div className="mb-6">
              <label htmlFor="serviceDetails" className="block text-sm font-medium text-gray-700 mb-1">
                مشخصات سرویس (JSON)
              </label>
              <textarea
                id="serviceDetails"
                value={editingOrder.serviceDetails || ''}
                onChange={e => setEditingOrder(s => ({ ...s, serviceDetails: e.target.value }))}
                className="w-full p-2 border border-gray-300 rounded-md h-32 resize-y focus:ring-blue-500 focus:border-blue-500"
                placeholder='مثال: {"key": "value", "items": ["item1", "item2"]}'
              />
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition-colors duration-200"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                ذخیره
              </button>
            </div>
          </form>
        </div>
      )}

      {/* مودال تأیید حذف */}
      {showDeleteConfirm && (
        <ConfirmationModal
          message="آیا از حذف این سفارش مطمئن هستید؟ این عملیات قابل بازگشت نیست."
          onConfirm={handleDeleteConfirmed}
          onCancel={handleDeleteCancelled}
        />
      )}

      {/* مودال اطلاعات محرمانه (Order Note) */}
      {showNoteModal && selectedOrderIdForNote && (
        <OrderNoteModal
          orderId={selectedOrderIdForNote}
          onClose={closeNoteModal}
          onSaveSuccess={handleNoteSaveSuccess}
        />
      )}
    </>
  );
}