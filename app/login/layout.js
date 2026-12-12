export const metadata = {
  title: "Welcome — Masuk Akun",
  description: "Masuk ke akunmu untuk melanjutkan.",
};

export default function LoginLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-[#111827] font-[family-name:var(--font-geist-sans)]">
      {children}
    </div>
  );
}
