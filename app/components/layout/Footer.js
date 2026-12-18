"use client";

import Link from "next/link";
import BrandLogo from "./BrandLogo";

/**
 * Site footer with route navigation links, info modal triggers, and contact details.
 */
export default function Footer({ onOpenInfoModal }) {
  return (
    <footer className="w-full border-t border-[#E2E8F0] bg-[#F4F7FB] text-[#475569]">
      <div className="mx-auto w-full max-w-[1040px] px-4 py-12 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand + Description */}
          <div className="space-y-3 lg:col-span-5">
            <BrandLogo />
            <p className="max-w-[260px] text-[12px] leading-relaxed text-[#64748B]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt.
            </p>
          </div>

          {/* Navigasi */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-bold text-[#0F172A]">Navigasi</h3>
            <ul className="mt-3 space-y-2 text-[12px]">
              <li>
                <Link href="/" className="hover:text-[#0F172A]">
                  Informasi Lomba
                </Link>
              </li>
              <li>
                <Link href="/request" className="hover:text-[#0F172A]">
                  Request Lomba
                </Link>
              </li>
              <li>
                <Link href="/bookmark" className="hover:text-[#0F172A]">
                  Bookmark
                </Link>
              </li>
            </ul>
          </div>

          {/* Informasi */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-bold text-[#0F172A]">Informasi</h3>
            <ul className="mt-3 space-y-2 text-[12px]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal("tentang-kami")}
                  className="cursor-pointer hover:text-[#0F172A]"
                >
                  Tentang Kami
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal("pusat-bantuan")}
                  className="cursor-pointer hover:text-[#0F172A]"
                >
                  Pusat Bantuan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal("hubungi-kami")}
                  className="cursor-pointer hover:text-[#0F172A]"
                >
                  Hubungi Kami
                </button>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold text-[#0F172A]">Kontak</h3>
            <ul className="mt-3 space-y-2 text-[12px] text-[#64748B]">
              <li>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </li>
              <li>
                <a
                  href="mailto:lorem.ipsum@example.com"
                  className="text-[#1B4D89] hover:underline"
                >
                  lorem.ipsum@example.com
                </a>
              </li>
              <li>+00 000 0000 0000</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6 text-[11px] text-[#64748B] sm:flex-row">
          <p>© 2026 SMK TI Bazma. Lorem ipsum dolor sit amet.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenInfoModal("kebijakan-privasi")}
              className="cursor-pointer hover:text-[#0F172A]"
            >
              Kebijakan Privasi
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal("syarat-ketentuan")}
              className="cursor-pointer hover:text-[#0F172A]"
            >
              Syarat &amp; Ketentuan
            </button>
            <span>Instagram · LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
