"use client";

const VARIANT_CLASSES = {
  info: "bg-[#E0F2FE] text-[#075985]",
  error: "bg-[#FEE2E2] text-[#991B1B]",
  success: "bg-[#DCFCE7] text-[#166534]",
};

/**
 * Reusable alert message banner.
 */
export default function Alert({ variant = "info", className = "", children }) {
  if (!children) return null;

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.info;

  return (
    <p
      role="status"
      className={`rounded-xl px-4 py-2.5 text-xs font-medium ${variantClass} ${className}`.trim()}
    >
      {children}
    </p>
  );
}
