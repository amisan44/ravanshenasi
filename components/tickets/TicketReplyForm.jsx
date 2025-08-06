'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from 'react-simple-wysiwyg';

export default function TicketReplyForm({ ticketId }) {
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const res = await fetch(`/api/user/tickets/${ticketId}/reply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });

    if (res.ok) {
      setMessage('');
      router.refresh(); // بروزرسانی صفحه
    } else {
      alert('خطا در ارسال پاسخ');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="font-bold mb-2">پاسخ شما:</h3>
      <Editor value={message} onChange={e => setMessage(e.target.value)} />
      <button type="submit" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        ارسال پاسخ
      </button>
    </form>
  );
}
