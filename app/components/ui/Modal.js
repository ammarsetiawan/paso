"use client";

/**
 * Reusable accessible modal backdrop and dialog container.
 */
export default function Modal({
  isOpen,
  onClose,
  labelledBy,
  maxWidthClass = "max-w-[520px]",
  panelClassName = "overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl",
  children,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidthClass} ${panelClassName}`.trim()}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
