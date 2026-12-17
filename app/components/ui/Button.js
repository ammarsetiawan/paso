"use client";

const VARIANT_CLASSES = {
  primary:
    "rounded-full bg-[#1B4D89] text-white hover:bg-[#153C6C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2",
  secondary:
    "rounded-full border border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2",
  ghost:
    "rounded-full text-[#1B4D89] hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3]",
};

const SIZE_CLASSES = {
  sm: "px-4 py-1.5 text-xs font-semibold",
  md: "px-5 py-2 text-xs font-semibold",
  lg: "px-6 py-2.5 text-sm font-semibold",
};

/**
 * Reusable button component with consistent radius, focus ring, and variants.
 */
export default function Button({
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${variantClass} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
