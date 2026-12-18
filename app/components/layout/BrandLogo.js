import Image from "next/image";
import Link from "next/link";

/**
 * Brand logo linking back to the home page.
 */
export default function BrandLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3]"
    >
      <Image
        src="/images/logo-smk-ti-bazma.png"
        alt="Logo SMK TI Bazma"
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 object-contain"
      />
      <div className="leading-tight">
        <span className="block text-[15px] font-bold tracking-tight text-[#0F172A]">
          SMK TI Bazma
        </span>
        <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
          INFO LOMBA
        </span>
      </div>
    </Link>
  );
}
