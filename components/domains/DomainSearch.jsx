// components/DomainSearch.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useCart } from "../../context/CartContext";
import Domainprice from '../../components/domains/Domainpprice';

export default function DomainSearch() {
  const [domain, setDomain]         = useState("");
  const [loading, setLoading]       = useState(false);
  const [options, setOptions]       = useState([]);
  const [selectedId, setSelectedId]   = useState(null);
  const [whoisText, setWhoisText]   = useState("");
  const [available, setAvailable]   = useState(false);
  const [showModal, setShowModal]   = useState(false);
  const router                      = useRouter();
  const { addItem }                 = useCart();

  const checkDomain = async () => {
    if (!domain) return;
    setLoading(true);
    setOptions([]);
    setSelectedId(null);
    setWhoisText("");
    setAvailable(false);
    try {
      const res  = await axios.get(`/api/domains/check?domain=${encodeURIComponent(domain)}`);
      const data = res.data;
      if (data.available && Array.isArray(data.prices)) {
        setOptions(data.prices);
        setSelectedId(data.prices[0].id);
        setAvailable(true);
      }
      setWhoisText(data.whois || "");
      setShowModal(true);
    } catch {
      alert("خطا در بررسی دامنه");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    const opt = options.find(o => o.id === selectedId);
    if (!opt) return;
    addItem({ domain, year: opt.year, price: opt.price, serviceTypeId: 1 });
    router.push('/cart');
  };

  return (
    <>
      {/* جعبهٔ جستجو */}
      <div className="max-w-xl mx-auto mt-10 p-4 bg-white rounded shadow">
        <h1 className="text-[20px] font-normal mb-4">جستجوی دامنه</h1>


        <div className="relative flex">
          <input
            type="text"
            value={domain}
            onChange={e => setDomain(e.target.value)}
            placeholder="مثلاً example.com"
            className="py-2.5 sm:py-3 px-4 pe-11 block w-full border border-gray-200 rounded-r-lg sm:text-sm focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
          />
          <button
            onClick={checkDomain}
            disabled={loading}
            className="py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-l-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? "در حال بررسی..." : "جستجو"}
          </button>
        </div>
        <Domainprice year={1} extensions={['com', 'org','ir','net']} />

      </div>

      {/* مودال */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-200 ${
          showModal
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* بک‌دراپ نیمه‌شفاف */}
        <div
          className="absolute inset-0 bg-blue-950/90"
          onClick={() => setShowModal(false)}
        />

        {/* محتوا */}
        <div className="relative bg-white rounded-lg shadow-lg max-w-lg w-full m-4 overflow-hidden">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h3 className="text-lg font-semibold text-gray-800">نتایج جستجو</h3>
            <button
              onClick={() => setShowModal(false)}
              className="text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div className="p-4">
            {available ? (
              <>
                <p className="text-green-700 mb-3 font-semibold">
                  ✅ دامنه {domain} آزاد است
                </p>
                <div className="space-y-2 mb-4">
                  {options.map(opt => (
                    <label
                      key={opt.id}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="radio"
                        name="duration"
                        checked={selectedId === opt.id}
                        onChange={() => setSelectedId(opt.id)}
                        className="form-radio"
                      />
                      <span>
                        {opt.year} سال — {opt.price.toLocaleString()} تومان
                      </span>
                    </label>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p className="text-red-700 mb-3 font-semibold">
                  ❌ دامنه قبلاً ثبت شده
                </p>
                <pre className="bg-gray-100 p-3 rounded whitespace-pre-wrap max-h-60 overflow-auto">
                  {whoisText}
                </pre>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 px-4 py-3 border-t">
            <button
              onClick={() => setShowModal(false)}
              className="py-2 px-4 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
            >
              بستن
            </button>
            {available && (
              <button
                onClick={handleRegister}
                className="py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                ثبت سفارش
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
