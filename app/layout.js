import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "SMK TI Bazma — Info Lomba",
  description:
    "Portal informasi lomba, pengajuan lomba, dan bookmark kompetisi untuk siswa.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111827] font-[family-name:var(--font-geist-sans)]">
        {children}
      </body>
    </html>
  );
}
