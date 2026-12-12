export const metadata = {
  title: "Join Us — Registrasi Akun",
  description: "Buat akun baru dan mulai perjalananmu bersama kami.",
};

export default function RegistrationLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-[#111827] font-[family-name:var(--font-geist-sans)]">
      {children}
    </div>
  );
}
