"use client";

import Link from "next/link";
import BrandLogo from "./BrandLogo";

const NAV_ITEMS = [
  { id: "info", label: "Informasi Lomba", href: "/" },
  { id: "request", label: "Request Lomba", href: "/request" },
  { id: "bookmark", label: "Bookmark", href: "/bookmark" },
];

/**
 * Top navigation bar with brand logo, floating pill route links, and user profile menu.
 */
export default function Navbar({
  activeNav,
  bookmarkCount,
  displayName,
  userInitials,
  isProfileOpen,
  onToggleProfile,
  onCloseProfile,
  isLoggingOut,
  onLogout,
}) {
  return (
    <>
      <header className="w-full bg-white">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Center Floating Pill Nav (Desktop only) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden justify-center md:order-2 md:flex md:w-auto"
          >
          <div className="inline-flex items-center gap-5 rounded-full border border-[#E5E7EB] bg-white px-5 py-2.5 shadow-[0_6px_22px_rgba(15,23,42,0.08)] sm:gap-8 sm:px-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 pb-0.5 text-[13px] transition-colors sm:text-[14px] ${
                    isActive
                      ? "border-b-2 border-[#111827] font-semibold text-[#111827]"
                      : "font-medium text-[#475569] hover:text-[#111827]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === "bookmark" && bookmarkCount > 0 && (
                    <span className="rounded-full bg-[#1B4D89] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                      {bookmarkCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Right User Profile Pill */}
        <div className="relative order-2 md:order-3">
          <button
            type="button"
            onClick={onToggleProfile}
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
            className="flex cursor-pointer items-center gap-2.5 rounded-full bg-[#3A82C4] py-1 pl-3.5 pr-1.5 text-white shadow-sm transition-colors hover:bg-[#2F73B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2"
          >
            <svg
              className="h-3.5 w-3.5 text-white/90"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
            <span className="text-[13px] font-medium">{displayName}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#173D7A] text-[11px] font-bold text-white">
              {userInitials}
            </span>
          </button>

          {isProfileOpen && (
            <div
              role="menu"
              className="absolute right-0 z-30 mt-2 w-48 rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-lg"
            >
              <Link
                href="/bookmark"
                role="menuitem"
                onClick={onCloseProfile}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] text-[#334155] hover:bg-[#F1F5F9]"
              >
                <span>Bookmark Saya</span>
                <span className="text-xs font-semibold text-[#1B4D89]">
                  {bookmarkCount}
                </span>
              </Link>
              <Link
                href="/login"
                role="menuitem"
                onClick={onCloseProfile}
                className="block rounded-xl px-3 py-2 text-[13px] text-[#334155] hover:bg-[#F1F5F9]"
              >
                Masuk Akun
              </Link>
              <Link
                href="/registration"
                role="menuitem"
                onClick={onCloseProfile}
                className="block rounded-xl px-3 py-2 text-[13px] font-medium text-[#1B4D89] hover:bg-[#F1F5F9]"
              >
                Daftar Akun Baru
              </Link>
              <button
                type="button"
                role="menuitem"
                disabled={isLoggingOut}
                onClick={onLogout}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] font-bold text-red-500 hover:bg-[#F1F5F9] disabled:opacity-60"
              >
                <span>{isLoggingOut ? "Keluar..." : "logout"}</span>
              </button>
            </div>
          )}
        </div>
        </div>
      </header>

      {/* Mobile Floating Bottom Navbar */}
      <nav
        aria-label="Navigasi utama mobile"
        className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-[440px] md:hidden"
      >
        <div className="grid grid-cols-3 items-center rounded-full border border-[#2D96F3] bg-white px-3 py-2.5 shadow-[0_10px_28px_rgba(15,23,42,0.14)]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-1 rounded-full py-1 text-[11px] transition-colors ${
                  isActive
                    ? "font-bold text-[#0F4C81]"
                    : "font-medium text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                <span className="relative">
                  {item.id === "info" && (
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                      />
                    </svg>
                  )}
                  {item.id === "request" && (
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4.5v15m7.5-7.5h-15"
                      />
                    </svg>
                  )}
                  {item.id === "bookmark" && (
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill={isActive ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
                      />
                    </svg>
                  )}
                  {item.id === "bookmark" && bookmarkCount > 0 && (
                    <span className="absolute -right-2.5 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1B4D89] px-1 text-[9px] font-bold leading-none text-white">
                      {bookmarkCount}
                    </span>
                  )}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
