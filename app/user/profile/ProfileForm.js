"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

export default function ProfileForm({ initialProfile }) {
  const { data: session, update } = useSession();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [photoFile, setPhotoFile] = useState(null); // این state برای نگهداری فایل انتخاب شده است

  const [formState, setFormState] = useState({
    name: initialProfile?.name || "",
    email: initialProfile?.email || "",
    mobile: initialProfile?.mobile || "",
    codemelli: initialProfile?.profile?.codemelli || "",
    address: initialProfile?.profile?.address || "",
    postalcode: initialProfile?.profile?.postalcode || "",
    tel: initialProfile?.profile?.tel || "",
    photoUrl: initialProfile?.profile?.photoUrl || "",
  });

  const { register, handleSubmit, reset } = useForm({
    defaultValues: formState,
  });

  useEffect(() => {
    reset(formState);
    // وقتی initialProfile تغییر کرد، photoFile را هم ریست کنید
    setPhotoFile(null);
  }, [formState, reset, initialProfile]); // initialProfile را به dependencies اضافه کنید

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      const data = new FormData();
      for (let key in formData) {
        // اطمینان حاصل کنید که photoUrl از فرم دیتا ارسال نشود
        // زیرا ما photoFile را جداگانه ارسال می کنیم
        if (key !== "photoUrl") {
          data.append(key, formData[key]);
        }
      }
      if (photoFile) {
        data.append("photo", photoFile);
      }

      await axios.put("/api/user/profile", data);
      await update(); // بروزرسانی session

      // ⬅️ دریافت اطلاعات جدید و اعمال در فرم
      const res = await axios.get("/api/user/profile");
      const updatedProfile = res.data;
      setFormState({
        name: updatedProfile.name || "",
        email: updatedProfile.email || "",
        mobile: updatedProfile.mobile || "",
        codemelli: updatedProfile.profile?.codemelli || "",
        address: updatedProfile.profile?.address || "",
        postalcode: updatedProfile.profile?.postalcode || "",
        tel: updatedProfile.profile?.tel || "",
        photoUrl: updatedProfile.profile?.photoUrl || "",
      });
      setPhotoFile(null); // فایل انتخاب شده را بعد از آپلود موفقیت آمیز پاک کنید
      setEditing(false); // برگشت به حالت نمایش
    } catch (err) {
      alert("خطا: " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  // SVG آیکون برای آپلود
  const uploadIcon = (
    <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
    </svg>
  );

  const imageUrl = formState.photoUrl || "/images/default-avatar.jpg";

  if (!session) return <p className="p-6">در حال هدایت به لاگین...</p>;

  if (!editing) {
    return (
      <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded shadow pb-10 pt-8">
        <h1 className="text-2xl font-bold text-center text-[18px] ">پروفایل کاربری</h1>
        <div className="space-y-4 text-center mt-20">
          <div className="mx-auto w-32 h-32 relative -mt-16 border-4 border-white rounded-full overflow-hidden">
            <img src={imageUrl} alt="Profile" className="w-32 h-32 object-cover rounded-full border text-center" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-[12px]"><strong>نام:</strong> {formState.name}</div>
            <div className="text-[12px]"><strong>ایمیل:</strong> {formState.email}</div>
            <div className="text-[12px]"><strong>شماره موبایل:</strong> {formState.mobile}</div>
            <div className="text-[12px]"><strong>کد ملی:</strong> {formState.codemelli || "-"}</div>
            <div className="text-[12px]"><strong>آدرس:</strong> {formState.address || "-"}</div>
            <div className="text-[12px]"><strong>کد پستی:</strong> {formState.postalcode || "-"}</div>
            <div className="text-[12px]"><strong>شماره تماس:</strong> {formState.tel || "-"}</div>
          </div>
        </div>
        <div className="text-center">
          <button
            onClick={() => setEditing(true)}
            className="mt-6 bg-green-500 text-white p-2 rounded hover:bg-green-600 text-[12px]"
          >
            ویرایش پروفایل
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6 text-[18px] text-center">ویرایش پروفایل</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" encType="multipart/form-data">
        <div><label className="block mb-2 text-[12px]">نام</label>
          <input type="text" {...register("name")} className="w-full p-2 border rounded border-gray-300 text-[12px]" />
        </div>
        <div><label className="block mb-2 text-[12px]">ایمیل</label>
          <input type="email" {...register("email")} className="w-full p-2 border rounded border-gray-300 text-[12px]" />
        </div>
        <div><label className="block mb-2 text-[12px]">شماره موبایل</label>
          <input type="text" {...register("mobile")} className="w-full p-2 border rounded border-gray-300 text-[12px]" />
        </div>
        <div><label className="block mb-2 text-[12px]">کد ملی</label>
          <input type="text" {...register("codemelli")} className="w-full p-2 border rounded border-gray-300 text-[12px]" />
        </div>
        <div><label className="block mb-2 text-[12px]">آدرس</label>
          <textarea {...register("address")} className="w-full p-2 border rounded h-24 border-gray-300 text-[12px]" />
        </div>
        <div><label className="block mb-2 text-[12px]">کد پستی</label>
          <input type="text" {...register("postalcode")} className="w-full p-2 border rounded border-gray-300 text-[12px]" />
        </div>
        <div><label className="block mb-2 text-[12px]">شماره تماس</label>
          <input type="text" {...register("tel")} className="w-full p-2 border rounded border-gray-300 text-[12px]" />
        </div>

        {/* Start: Upload File Section */}
        <div>
          <label className="block mb-2 text-[12px]">عکس پروفایل</label>
          <div className="flex items-center justify-center w-full">
            <label htmlFor="photo-upload-file" className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                {!photoFile ? (
                  <>
                    {uploadIcon}
                    <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">برای آپلود کلیک کنید</span> یا فایل را بکشید و رها کنید</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">فقط فایل‌های تصویری (حداکثر 2MB)</p>
                    {/* نمایش عکس فعلی اگر وجود دارد و فایلی انتخاب نشده است */}
                    {formState.photoUrl && (
                        <div className="mt-4 text-center">
                            <p className="text-xs text-gray-600">عکس پروفایل فعلی:</p>
                            <img src={formState.photoUrl} alt="Current Profile" className="w-20 h-20 object-cover rounded-full mx-auto mt-2 border border-gray-300" />
                        </div>
                    )}
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-700 dark:text-gray-300 font-semibold text-center px-4">
                      فایل انتخاب شده: <span className="text-blue-600">{photoFile.name}</span>
                      <br/>
                      <span className="text-xs text-gray-500">حجم: {(photoFile.size / 1024 / 1024).toFixed(2)} MB</span>
                    </p>
                    {/* پیش‌نمایش عکس جدید */}
                    {photoFile && photoFile.type.startsWith('image/') && (
                      <img
                        src={URL.createObjectURL(photoFile)}
                        alt="Preview"
                        className="w-20 h-20 object-cover rounded-full mx-auto mt-4 border border-gray-300"
                      />
                    )}
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation(); // Prevent label click
                            setPhotoFile(null);
                            const fileInput = document.getElementById('photo-upload-file');
                            if (fileInput) fileInput.value = '';
                        }}
                        className="mt-2 text-red-600 hover:underline text-xs"
                    >
                        حذف فایل
                    </button>
                  </>
                )}
              </div>
              <input
                type="file"
                id="photo-upload-file" // ID منحصربه‌فرد
                accept="image/*"
                onChange={(e) => setPhotoFile(e.target.files[0])}
                className="hidden"
              />
            </label>
          </div>
        </div>
        {/* End: Upload File Section */}

        <div className="flex gap-4 mt-4 text-[12px]">
          <button type="submit" disabled={loading} className="flex-1 bg-blue-500 text-white p-2 rounded text-[12px]">
            {loading ? "در حال ذخیره..." : "ذخیره"}
          </button>
          <button type="button" onClick={() => setEditing(false)} disabled={loading} className="flex-1 bg-gray-300 text-gray-700 p-2 rounded">
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}