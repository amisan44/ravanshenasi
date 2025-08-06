// components/admin/OrderNoteModal.jsx
'use client';

import { useState, useEffect } from 'react';
import Editor from 'react-simple-wysiwyg';

// Props:
// - orderId: The ID of the order for which the note is being managed.
// - onClose: Callback function to close the modal.
// - onSaveSuccess: Callback function to be called after a successful save (e.g., to refresh parent list).
export default function OrderNoteModal({ orderId, onClose, onSaveSuccess }) {
  const [content, setContent] = useState('');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true); // State to manage loading of existing note

  // Function to load existing note content for the given orderId
  const loadNoteContent = async (id) => {
    setLoading(true);
    setStatus(null); // Clear previous status messages
    try {
      const res = await fetch(`/api/admin/order-notes?orderId=${id}`);
      const data = await res.json();
      if (data.note?.content) {
        setContent(data.note.content);
      } else {
        setContent(''); // No existing note, start with empty content
      }
    } catch (error) {
      console.error("Failed to load order note:", error);
      setStatus('❌ خطا در بارگذاری اطلاعات محرمانه');
      setContent(''); // Clear content on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orderId) {
      loadNoteContent(orderId);
    }
  }, [orderId]); // Reload content if orderId changes

  const handleSave = async () => {
    setStatus(null); // Clear previous status
    setLoading(true); // Show loading during save
    try {
      const res = await fetch('/api/admin/order-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: +orderId, content }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus('✅ اطلاعات با موفقیت ذخیره شد');
        if (onSaveSuccess) {
          onSaveSuccess(); // Notify parent to refresh
        }
        // Optionally, you might want to keep the modal open to show the success message
        // or close it immediately. For now, we'll keep it open for a moment.
        setTimeout(onClose, 1500); // Close after 1.5 seconds
      } else {
        setStatus('❌ خطا در ذخیره اطلاعات: ' + (data.error || 'خطای نامشخص'));
      }
    } catch (error) {
      console.error("Failed to save order note:", error);
      setStatus('❌ خطا در ذخیره اطلاعات');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl overflow-y-auto max-h-[90vh]">
        <h2 className="text-xl font-bold mb-4">
          افزودن/ویرایش اطلاعات محرمانه سفارش #{orderId}
        </h2>

        {loading ? (
          <p className="text-center py-6">در حال بارگذاری اطلاعات...</p>
        ) : (
          <>
            <label className="block mb-1 font-medium text-gray-700">اطلاعات محرمانه (HTML)</label>
            <Editor
              value={content}
              onChange={e => setContent(e.target.value)}
              className="border rounded p-2 border-gray-300 min-h-[200px]"
            />

            {status && (
              <p className={`mt-4 text-sm ${status.startsWith('✅') ? 'text-green-600' : 'text-red-600'}`}>
                {status}
              </p>
            )}

            <div className="flex justify-end gap-2 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
                disabled={loading}
              >
                انصراف
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                disabled={loading}
              >
                {loading ? 'در حال ذخیره...' : 'ذخیره اطلاعات'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
