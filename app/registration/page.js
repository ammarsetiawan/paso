"use client";
import { FcGoogle } from "react-icons/fc";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const SLIDES = [
  {
    id: 0,
    image: "/images/registration-bg.png",
    alt: "Latar belakang abstrak biru tua dan emas",
  },
  {
    id: 1,
    image: "/images/registration-bg.png",
    alt: "Latar belakang abstrak biru tua dan emas - slide 2",
  },
  {
    id: 2,
    image: "/images/registration-bg.png",
    alt: "Latar belakang abstrak biru tua dan emas - slide 3",
  },
  {
    id: 3,
    image: "/images/registration-bg.png",
    alt: "Latar belakang abstrak biru tua dan emas - slide 4",
  },
];


const INITIAL_FORM = {
  email: "",
  password: "",
  firstName: "",
  lastName: "",
  username: "",
  agreed: false,
};

export default function RegistrationPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [legalDialog, setLegalDialog] = useState(null); // "syarat" | "ketentuan" | null
  const [registeredUser, setRegisteredUser] = useState(null);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.email.trim()) {
      nextErrors.email = "E-mail wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Format e-mail tidak valid.";
    }

    if (!form.password) {
      nextErrors.password = "Password wajib diisi.";
    } else if (form.password.length < 8) {
      nextErrors.password = "Password minimal 8 karakter.";
    }

    if (!form.firstName.trim()) {
      nextErrors.firstName = "Nama depan wajib diisi.";
    }

    if (!form.lastName.trim()) {
      nextErrors.lastName = "Nama belakang wajib diisi.";
    }

    if (!form.username.trim()) {
      nextErrors.username = "Username wajib diisi.";
    } else if (form.username.trim().length < 3) {
      nextErrors.username = "Username minimal 3 karakter.";
    } else if (/\s/.test(form.username.trim())) {
      nextErrors.username = "Username tidak boleh mengandung spasi.";
    }

    if (!form.agreed) {
      nextErrors.agreed =
        "Kamu harus menyetujui syarat dan ketentuan yang berlaku.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setRegisteredUser({
      method: "email",
      fullName: `${form.firstName.trim()} ${form.lastName.trim()}`,
      email: form.email.trim(),
      username: form.username.trim(),
    });
  };

  // const handleGoogleAccountSelect = (account) => {
  //   setIsGoogleModalOpen(false);
  //   setRegisteredUser({
  //     method: "google",
  //     fullName: account.name,
  //     email: account.email,
  //   });
  // };

  const handleReset = () => {
    setRegisteredUser(null);
    setForm(INITIAL_FORM);
    setErrors({});
    setShowPassword(false);
  };

  const inputBaseClass =
    "w-full rounded-[12px] border bg-white px-4.5 py-3.5 text-[13px] text-[#111827] placeholder:text-[#6B7280] transition-colors focus:outline-none focus:ring-2";
  const getInputClass = (hasError) =>
    `${inputBaseClass} ${
      hasError
        ? "border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20"
        : "border-[#374151]/80 focus:border-[#2D96F3] focus:ring-[#2D96F3]/20"
    }`;

  return (
    <main className="min-h-screen w-full bg-white p-2.5 sm:p-3 lg:p-3.5 flex items-stretch justify-center">
      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-[1.78fr_1fr] lg:gap-6 items-stretch">
        {/* Left Hero Card */}
        <section
          aria-label="Sorotan visual registrasi"
          className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-[calc(100vh-28px)] overflow-hidden rounded-[24px] border-[3px] border-[#2D96F3] bg-[#041430]"
        >
          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              aria-hidden={activeSlide !== index}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                activeSlide === index ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 100vw, 64vw"
                className={`object-cover transition-transform duration-700 ease-out ${
                  activeSlide === index ? "scale-100" : "scale-[1.03]"
                }`}
              />
            </div>
          ))}

          {/* Scrim for guaranteed text contrast */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030B1A]/85 via-[#030B1A]/25 to-transparent" />

          {/* Headline + Slide Indicators */}
          <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col items-end gap-5 text-right">
              <h2 className="max-w-[560px] text-[28px] sm:text-[38px] lg:text-[44px] xl:text-[50px] font-semibold leading-[1.18] tracking-[-0.02em] text-white">
                <span className="underline decoration-2 underline-offset-4">
                  Maju
                </span>{" "}
                dan jadilah
                <br />
                <em className="font-bold italic">juara</em> dalam
                <br />
                bidangmu sendiri
              </h2>

              <div
                className="flex items-center gap-2.5"
                role="tablist"
                aria-label="Pilih slide latar"
              >
                {SLIDES.map((slide, index) => {
                  const isActive = activeSlide === index;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${index + 1} dari ${SLIDES.length}`}
                      onClick={() => setActiveSlide(index)}
                      className={`h-4 w-4 rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63C2F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041430] ${
                        isActive
                          ? "bg-white border-white scale-105"
                          : "bg-transparent border-white/75 hover:border-white"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Right Form Panel */}
        <section
          aria-label="Formulir pendaftaran"
          className="flex flex-col justify-center py-4 sm:py-6 lg:px-6"
        >
          <div className="mx-auto w-full max-w-[355px] xl:max-w-[380px]">
            {registeredUser ? (
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 sm:p-8 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>
                <h1 className="text-2xl font-bold text-[#111827]">
                  Pendaftaran Berhasil!
                </h1>
                <p className="mt-2 text-sm text-[#4B5563]">
                  {registeredUser.method === "google"
                    ? "Akun Google kamu berhasil terhubung."
                    : "Akun barumu sudah siap digunakan."}
                </p>

                <dl className="mt-5 space-y-2 rounded-xl border border-[#E5E7EB] bg-white p-4 text-left text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6B7280]">Nama</dt>
                    <dd className="font-medium text-[#111827]">
                      {registeredUser.fullName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#6B7280]">E-mail</dt>
                    <dd className="font-medium text-[#111827] truncate">
                      {registeredUser.email}
                    </dd>
                  </div>
                  {registeredUser.username && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#6B7280]">Username</dt>
                      <dd className="font-medium text-[#111827]">
                        @{registeredUser.username}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href="/login"
                    className="w-full rounded-[14px] bg-[#63C2F6] px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#4BB5F0]"
                  >
                    Masuk ke Akun
                  </Link>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full rounded-[14px] border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F3F4F6]"
                  >
                    Daftar Akun Lain
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h1 className="mb-7 text-center text-[32px] sm:text-[64px] font-bold tracking-[-0.02em] text-[#111827]">
                  Join Us!
                </h1>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* E-mail */}
                  <div>
                    <label htmlFor="reg-email" className="sr-only">
                      E-mail
                    </label>
                    <input
                      id="reg-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="E-mail"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "reg-email-error" : undefined
                      }
                      className={getInputClass(errors.email)}
                    />
                    {errors.email && (
                      <p
                        id="reg-email-error"
                        className="mt-1.5 text-xs text-[#DC2626]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password with show/hide toggle */}
                  <div>
                    <label htmlFor="reg-password" className="sr-only">
                      Buat password yang kuat
                    </label>
                    <div className="relative">
                      <input
                        id="reg-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Buat password yang kuat"
                        value={form.password}
                        onChange={(e) =>
                          updateField("password", e.target.value)
                        }
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                          errors.password ? "reg-password-error" : undefined
                        }
                        className={`${getInputClass(errors.password)} pr-11`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword
                            ? "Sembunyikan password"
                            : "Tampilkan password"
                        }
                        aria-pressed={showPassword}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#6B7280] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3]"
                      >
                        {showPassword ? (
                          <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                            />
                          </svg>
                        ) : (
                          <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p
                        id="reg-password-error"
                        className="mt-1.5 text-xs text-[#DC2626]"
                      >
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Nama depan & Nama belakang */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="reg-first-name" className="sr-only">
                        Nama depan
                      </label>
                      <input
                        id="reg-first-name"
                        name="firstName"
                        type="text"
                        autoComplete="given-name"
                        placeholder="Nama depan"
                        value={form.firstName}
                        onChange={(e) =>
                          updateField("firstName", e.target.value)
                        }
                        aria-invalid={Boolean(errors.firstName)}
                        aria-describedby={
                          errors.firstName ? "reg-first-name-error" : undefined
                        }
                        className={getInputClass(errors.firstName)}
                      />
                      {errors.firstName && (
                        <p
                          id="reg-first-name-error"
                          className="mt-1.5 text-xs text-[#DC2626]"
                        >
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="reg-last-name" className="sr-only">
                        Nama belakang
                      </label>
                      <input
                        id="reg-last-name"
                        name="lastName"
                        type="text"
                        autoComplete="family-name"
                        placeholder="Nama belakang"
                        value={form.lastName}
                        onChange={(e) =>
                          updateField("lastName", e.target.value)
                        }
                        aria-invalid={Boolean(errors.lastName)}
                        aria-describedby={
                          errors.lastName ? "reg-last-name-error" : undefined
                        }
                        className={getInputClass(errors.lastName)}
                      />
                      {errors.lastName && (
                        <p
                          id="reg-last-name-error"
                          className="mt-1.5 text-xs text-[#DC2626]"
                        >
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Username */}
                  <div>
                    <label htmlFor="reg-username" className="sr-only">
                      Buat username mu sendiri
                    </label>
                    <input
                      id="reg-username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      placeholder="Buat username mu sendiri"
                      value={form.username}
                      onChange={(e) => updateField("username", e.target.value)}
                      aria-invalid={Boolean(errors.username)}
                      aria-describedby={
                        errors.username ? "reg-username-error" : undefined
                      }
                      className={getInputClass(errors.username)}
                    />
                    {errors.username && (
                      <p
                        id="reg-username-error"
                        className="mt-1.5 text-xs text-[#DC2626]"
                      >
                        {errors.username}
                      </p>
                    )}
                  </div>

                  {/* Terms checkbox */}
                  <div className="pt-1">
                    <div className="flex items-start gap-5">
                      <input
                        id="reg-agreed"
                        name="agreed"
                        type="checkbox"
                        checked={form.agreed}
                        onChange={(e) =>
                          updateField("agreed", e.target.checked)
                        }
                        aria-invalid={Boolean(errors.agreed)}
                        aria-describedby={
                          errors.agreed ? "reg-agreed-error" : undefined
                        }
                        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-[6px] border-[#374151] accent-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3]"
                      />
                      <label
                        htmlFor="reg-agreed"
                        className="text-[13px] leading-snug text-[#1F2937] cursor-pointer"
                      >
                        Dengan melanjutkan anda setuju dan siap menghormati dan
                        mengikuti{" "}
                        <button
                          type="button"
                          onClick={() => setLegalDialog("syarat")}
                          className="text-[#2D96F3] hover:underline underline-offset-2 font-medium"
                        >
                          syarat
                        </button>{" "}
                        dan{" "}
                        <button
                          type="button"
                          onClick={() => setLegalDialog("ketentuan")}
                          className="text-[#111827] underline underline-offset-2 hover:text-[#2D96F3] font-medium"
                        >
                          ketentuan yang berlaku!
                        </button>
                      </label>
                    </div>
                    {errors.agreed && (
                      <p
                        id="reg-agreed-error"
                        className="mt-1.5 text-xs text-[#DC2626]"
                      >
                        {errors.agreed}
                      </p>
                    )}
                  </div>

                  {/* Primary Submit CTA */}
                  <button
                    type="submit"
                    className="w-full rounded-[12px] bg-[#63C2F6] px-6 py-3 text-[13px] font-bold text-[#0F172A] transition-colors hover:bg-[#4BB5F0] active:bg-[#38A7E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2 cursor-pointer"
                  >
                    Lanjutkan
                  </button>
                </form>

                {/* Login link */}
                <p className="mt-3.5 text-center text-[13px] text-[#374151]">
                  Sudah punya akun? masuk{" "}
                  <Link
                    href="/login"
                    className="font-medium text-[#2D96F3] hover:underline underline-offset-2"
                  >
                    Disini
                  </Link>
                </p>

                {/* Divider */}
                <div className="my-3 text-center text-[11px] font-bold text-[#111827]">
                  Atau
                </div>

                {/* Google Sign-In button */}
                <button
                  type="button"
                  onClick={() => setIsGoogleModalOpen(true)}
                  className="flex w-full items-center justify-center gap-2.5 rounded-[12px] border border-[#374151]/80 bg-white px-6 py-2.5 text-[13px] font-bold text-[#111827] transition-colors hover:bg-[#F9FAFB] active:bg-[#F3F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2 cursor-pointer"
                ><FcGoogle className="h-7 w-7"/>

                  <span>Masuk dengan Google</span>
                </button>
              </>
            )}
          </div>
        </section>
      </div>
    
      {/* Placeholder Syarat & Ketentuan Modal */}
      {legalDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-dialog-title"
          onClick={() => setLegalDialog(null)}
        >
          <div
            className="w-full max-w-[440px] rounded-2xl bg-white p-6 shadow-xl border border-[#E5E7EB]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="legal-dialog-title"
              className="text-lg font-bold text-[#111827]"
            >
              {legalDialog === "syarat"
                ? "Syarat Penggunaan (Placeholder)"
                : "Ketentuan yang Berlaku (Placeholder)"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              Ini adalah konten placeholder untuk{" "}
              {legalDialog === "syarat"
                ? "Syarat Penggunaan"
                : "Ketentuan yang Berlaku"}
              . Konten resmi dapat diperbarui setelah dokumen kebijakan final
              tersedia.
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDialog(null)}
                className="rounded-[12px] bg-[#63C2F6] px-5 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#4BB5F0] transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
