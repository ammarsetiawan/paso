"use client";

/**
 * Reusable pill select dropdown with accessible hidden label and chevron icon.
 */
export default function Select({
  id,
  label,
  value,
  onChange,
  placeholder,
  options = [],
  className = "",
}) {
  return (
    <div className="relative">
      {label && (
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
      )}
      <select
        id={id}
        value={value}
        onChange={onChange}
        className={`appearance-none rounded-full border border-[#1B4D89]/75 bg-white pl-4 pr-9 py-2 text-[12px] sm:text-[13px] text-[#334155] transition-colors hover:border-[#1B4D89] focus:outline-none focus:ring-2 focus:ring-[#2D96F3]/30 cursor-pointer ${className}`.trim()}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#1B4D89]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
        />
      </svg>
    </div>
  );
}
