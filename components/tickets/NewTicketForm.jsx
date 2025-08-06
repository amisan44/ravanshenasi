'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Editor from 'react-simple-wysiwyg';

export default function NewTicketForm() {
  const { data: session } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({
    target: '', // هم برای سفارش هم دپارتمان
    title: '',
    file: null
  });
  const [text, setText] = useState('');

  const departments = [
    { value: 'dept-sales', label: 'واحد فروش' },
    { value: 'dept-support', label: 'واحد پشتیبانی' },
    { value: 'dept-billing', label: 'واحد مالی' }
  ];

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/user/orders');
        if (!res.ok) return;
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error('خطا در واکشی سفارش‌ها:', err);
      }
    };
    fetchOrders();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const body = new FormData();
    body.append('title', form.title);
    body.append('target', form.target);
    body.append('message', text);
    if (form.file) body.append('file', form.file);

    const res = await fetch('/api/user/tickets', {
      method: 'POST',
      body
    });

    if (res.ok) {
      alert('تیکت با موفقیت ثبت شد.');
      router.push('/user/tickets');
    } else {
      alert('خطا در ثبت تیکت.');
    }
  };

  // SVG آیکون برای آپلود
  const uploadIcon = (
    <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
    </svg>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow max-w-xl mx-auto mt-8">
      <h2 className="text-lg font-bold mb-4 text-[15px]">ارسال تیکت جدید</h2>

      <input
        name="title"
        placeholder="عنوان تیکت"
        className="w-full border border-gray-300 p-2 rounded text-[13px]"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />

      <label className="block font-medium text-[14px]">مخاطب:</label>
      <select
        name="target"
        className="w-full border border-gray-300 p-2 rounded text-[13px]"
        value={form.target}
        onChange={(e) => setForm({ ...form, target: e.target.value })}
        required
      >
        <option value="">انتخاب سفارش یا دپارتمان</option>

        {/* دپارتمان‌ها */}
        <optgroup label="ارسال به واحدها">
          {departments.map((dept) => (
            <option key={dept.value} value={dept.value}>
              {dept.label}
            </option>
          ))}
        </optgroup>

        {/* سفارشات کاربر */}
        {orders.length > 0 && (
          <optgroup label="سفارشات من">
            {orders.map((order) => (
              <option key={order.id} value={`order-${order.id}`}>
                سفارش #{order.id}
              </option>
            ))}
          </optgroup>
        )}
      </select>

      <label className="block font-medium mt-4 mb-1 text-[14px]">توضیحات:</label>
      <Editor
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border rounded p-2 border-gray-300"
      />

      <div>
        <label className="block font-medium mt-4 mb-1 text-[14px]">ضمیمه:</label>

        {/* اینجا تغییرات اعمال شده است */}
        <div className="flex items-center justify-center w-full">
            <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    {/* نمایش آیکون و متن راهنما فقط زمانی که فایلی انتخاب نشده است */}
                    {!form.file ? (
                        <>
                            {uploadIcon}
                            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">برای آپلود کلیک کنید</span> یا فایل را بکشید و رها کنید</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG, GIF, PDF, DOC, DOCX (حداکثر 2MB)</p>
                        </>
                    ) : (
                        // نمایش نام فایل انتخاب شده
                        <p className="text-sm text-gray-700 dark:text-gray-300 font-semibold text-center px-4">
                            فایل انتخاب شده: <span className="text-blue-600">{form.file.name}</span>
                            <br/>
                            <span className="text-xs text-gray-500">حجم: {(form.file.size / 1024 / 1024).toFixed(2)} MB</span>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation(); // جلوگیری از فعال شدن input file
                                    setForm({ ...form, file: null });
                                    // همچنین باید مقدار input file را هم ریست کنید تا در صورت انتخاب مجدد همان فایل، onChange دوباره فعال شود
                                    const fileInput = document.getElementById('dropzone-file');
                                    if (fileInput) fileInput.value = '';
                                }}
                                className="mt-2 text-red-600 hover:underline text-xs"
                            >
                                حذف فایل
                            </button>
                        </p>
                    )}
                </div>
                <input
                    type="file"
                    id="dropzone-file"
                    accept="image/*,.pdf,.doc,.docx"
                    onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
                    className="hidden" // این کلاس input را پنهان می کند
                />
            </label>
        </div>
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full text-[14px]"
      >
        ارسال تیکت
      </button>
    </form>
  );
}