'use client';

import { useState } from 'react';

export default function TicketDetails({ ticket, isAdmin = false }) {
  const [replyText, setReplyText] = useState('');
  const [replies, setReplies] = useState(ticket.replies || []);

  const sendReply = async () => {
    if (!replyText.trim()) return;
    const res = await fetch(`/api/admin/tickets/${ticket.id}/reply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: replyText }),
    });

    if (res.ok) {
      const newReply = await res.json();
      setReplies([...replies, newReply]);
      setReplyText('');
    } else {
      alert('خطا در ارسال پاسخ');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">تیکت #{ticket.id} - {ticket.title}</h2>
      <p><strong>کاربر:</strong> {ticket.user?.name || '---'}</p>
      <p><strong>وضعیت:</strong> {ticket.status}</p>
      {ticket.order && <p><strong>سفارش مرتبط:</strong> #{ticket.order.id}</p>}
      <p className="bg-gray-100 p-4 rounded"><strong>متن پیام:</strong><br />{ticket.message}</p>

      {ticket.fileUrl && (
        <p>
          فایل پیوست: <a href={ticket.fileUrl} className="text-blue-600 underline" target="_blank">مشاهده</a>
        </p>
      )}

      <div className="border-t pt-4">
        <h3 className="font-semibold mb-2">پاسخ‌ها</h3>
        {replies.length === 0 ? (
          <p>هنوز پاسخی ثبت نشده است.</p>
        ) : (
          <ul className="space-y-3">
            {replies.map(reply => (
              <li key={reply.id} className="border rounded p-3">
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>{reply.user?.name || 'ادمین'}</span>
                  <span>{new Date(reply.createdAt).toLocaleString()}</span>
                </div>
                <p className="mt-2 text-gray-800">{reply.message}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* فرم ارسال پاسخ */}
      <div className="border-t pt-4">
        <textarea
          rows={4}
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          className="w-full border rounded p-2"
          placeholder="پاسخ خود را بنویسید..."
        ></textarea>
        <button
          onClick={sendReply}
          className="mt-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          ارسال پاسخ
        </button>
      </div>
    </div>
  );
}
