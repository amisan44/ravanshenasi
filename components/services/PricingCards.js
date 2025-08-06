// components/services/PricingCards.js
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../context/CartContext";
import DetailsPlan from "./DetailsPlan";

export default function PricingCards({ serviceTypeId }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [plans, setPlans] = useState([]);
  const [error, setError] = useState(null);

  // Modal state …
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [subscriptionType, setSubscriptionType] = useState("MONTHLY");
  const [domainInput, setDomainInput] = useState("");

  const subscriptionOptions = [
    { label: "ماهیانه", value: "MONTHLY" },
    { label: "سه‌ماهه", value: "QUARTERLY" },
    { label: "شش‌ماهه", value: "SEMIANNUAL" },
    { label: "یکساله", value: "YEARLY" },
  ];

  useEffect(() => {
    async function loadPlans() {
      try {
        const res = await fetch(`/api/services/${serviceTypeId}`, {
          credentials: "include",
        });
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`API error: ${res.status} ${text}`);
        }
        const data = await res.json();
        setPlans(data);
      } catch (err) {
        console.error("Failed to load plans:", err);
        setError(err.message);
        setPlans([]);
      }
    }
    loadPlans();
  }, [serviceTypeId]);

  const openModal = (plan) => {
    setSelectedPlan(plan);
    setSubscriptionType("MONTHLY");
    setDomainInput("");
    setShowModal(true);
  };

  const confirmSubscription = () => {
    if (!selectedPlan || !domainInput.trim()) return;
    localStorage.setItem("domain", domainInput.trim());
    addItem({
      id: selectedPlan.id,
      title: selectedPlan.title,
      price: selectedPlan.price,
      serviceTypeId,
      subscriptionType,
      domain: domainInput.trim(),
    });
    setShowModal(false);
    router.push("/cart");
  };

  if (error) {
    return <p className="text-red-500">خطا در بارگذاری پلن‌ها: {error}</p>;
  }
  if (!plans.length) {
    return <p>پلنی موجود نیست.</p>;
  }

  return (
    <>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="flex flex-col border border-gray-200 rounded-xl p-6 hover:shadow transition"
          >
            <h3 className="text-[16px] font-bold mb-2 text-blue-700">{plan.title}</h3>

            {/* اینجا ویژگی‌ها را نمایش می‌دهیم */}
            <DetailsPlan features={plan.description} />
            <p className="text-[14px] font-semibold text-green-600 mb-2 mt-5">
              {plan.price.toLocaleString()} ریال
            </p>
            <p className="text-blue-700 text-[13px]">
              ماهیانه
            </p>
            <button
              type="button"
              onClick={() => openModal(plan)}
              className="mt-5 py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg 
              border border-gray-300 bg-white text-gray-800 shadow-2xs hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none
               focus:outline-hidden focus:bg-gray-50 dark:bg-transparent hover:cursor-pointer
               dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800"
            >
              سفارش
            </button>
          </div>
        ))}
      </div>

      {/* مودال ثبت سفارش */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-[13px] font-bold mb-4">جزئیات سفارش</h2>

            {/* انتخاب دوره */}
            <div className="space-y-4">
              <div>
                <p className="font-medium mb-2">انتخاب دوره اشتراک:</p>
                <div className="space-y-2">
                  {subscriptionOptions.map((opt) => (
                    <label key={opt.value} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="subscription"
                        value={opt.value}
                        checked={subscriptionType === opt.value}
                        onChange={() => setSubscriptionType(opt.value)}
                        className="form-radio"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* فیلد دامنه */}
              <div>
                <label className="block mb-1 font-medium">
                  دامنه مورد نظر:
                </label>
                <input
                  type="text"
                  value={domainInput}
                  onChange={(e) => setDomainInput(e.target.value)}
                  placeholder="مثال: example.com"
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>

            {/* دکمه‌ها */}
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                انصراف
              </button>
              <button
                onClick={confirmSubscription}
                disabled={!domainInput.trim()}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
              >
                ثبت نهایی
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
