"use client";

const BASE_FIELD_CLASS =
  "w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#111827] focus:border-[#2D96F3] focus:outline-none focus:ring-2 focus:ring-[#2D96F3]/20";

/**
 * Reusable labeled input field.
 */
export function Input({ id, label, className = "", ...props }) {
  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-semibold text-[#334155]"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`${BASE_FIELD_CLASS} ${className}`.trim()}
        {...props}
      />
    </div>
  );
}

/**
 * Reusable labeled textarea field.
 */
export function Textarea({ id, label, className = "", ...props }) {
  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-semibold text-[#334155]"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`${BASE_FIELD_CLASS} ${className}`.trim()}
        {...props}
      />
    </div>
  );
}
