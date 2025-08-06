// components/services/DetailsPlan.js
"use client";

export default function DetailsPlan({ features }) {
  if (!features) return null;

  let items = [];

  // فقط اگر features یک رشته باشد که با [ شروع می‌شود، سعی به پارس JSON می‌کنیم  
  if (typeof features === "string" && features.trim().startsWith("[")) {
    try {
      items = JSON.parse(features);
    } catch {
      // JSON نامعتبر، بی‌صدا رد می‌شویم
      return null;
    }
  } else if (Array.isArray(features)) {
    items = features;
  } else {
    // نه JSON هست و نه آرایه—هیچ کاری نمی‌کنیم
    return null;
  }

  if (!items.length) return null;

  return (
    <div className="mt-4 text-right">
      <h4 className="font-medium mb-2 text-[12px]">ویژگی‌ها:</h4>
      <ul className="list-disc list-inside space-y-1 text-gray-700">
        {items.map((obj, idx) =>
          Object.entries(obj).map(([key, value]) => (
            <li key={`${idx}-${key}`}>
              <span className="font-semibold text-[12px]">{key}:</span>{" "}
              <span className="font-normal text-[12px]">{String(value)}</span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
