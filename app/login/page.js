"use client";

import { setCachedUser } from "@/lib/auth-cache";
import { FcGoogle } from "react-icons/fc";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
};

export default function LoginPage() {
  const router = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (serverError) setServerError("");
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
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setServerError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email.trim(),
          password: form.password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
        }
        setServerError(data.message || "Gagal masuk. Silakan coba lagi.");
        return;
      }

      if (data.user) {
        setCachedUser(data.user);
      }

      router.replace("/");
      router.refresh();
    } catch {
      setServerError("Tidak dapat terhubung ke server. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (isGoogleLoading || isSubmitting) return;
    setIsGoogleLoading(true);
    setServerError("");

    try {
      const response = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ next: "/" }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.url) {
        setServerError(
          data.message || "Gagal memulai autentikasi dengan Google."
        );
        return;
      }

      window.location.assign(data.url);
    } catch {
      setServerError("Tidak dapat terhubung ke server. Silakan coba lagi.");
    } finally {
      setIsGoogleLoading(false);
    }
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
          aria-label="Sorotan visual masuk"
          className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-[calc(100vh-28px)] overflow-hidden rounded-[24px] border-[3px] border-[#2D96F3] bg-[#041430]"
        >
          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              aria-hidden={activeSlide !== index}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                activeSlide === index
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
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
                SELAMAT <em className="font-semibold italic">DATANG</em>
                <br />
                KEMBALI
                <br />
                <span className="underline decoration-2 underline-offset-4">
                  PEJUANG
                </span>{" "}
                <em className="font-bold italic">PRESTASI</em>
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
          aria-label="Formulir masuk"
          className="flex flex-col justify-center py-4 sm:py-6 lg:px-6"
        >
          <div className="mx-auto w-full max-w-[355px] xl:max-w-[380px]">
            <h1 className="mb-7 text-center text-[32px] sm:text-[64px] font-bold tracking-[-0.02em] text-[#111827]">
              Welcome!
            </h1>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-[12px] border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-xs text-[#B91C1C]"
                    >
                      {serverError}
                    </div>
                  )}

                  {/* E-mail */}
                  <div>
                    <label htmlFor="login-email" className="sr-only">
                      E-mail
                    </label>
                    <input
                      id="login-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="E-mail"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "login-email-error" : undefined
                      }
                      className={getInputClass(errors.email)}
                    />
                    {errors.email && (
                      <p
                        id="login-email-error"
                        className="mt-1.5 text-xs text-[#DC2626]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password with show/hide toggle */}
                  <div>
                    <label htmlFor="login-password" className="sr-only">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="login-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) =>
                          updateField("password", e.target.value)
                        }
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                          errors.password ? "login-password-error" : undefined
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
                        id="login-password-error"
                        className="mt-1.5 text-xs text-[#DC2626]"
                      >
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Primary Submit CTA */}
                  <button
                    type="submit"
                    disabled={isSubmitting || isGoogleLoading}
                    className="w-full rounded-[12px] bg-[#63C2F6] px-6 py-3 text-[13px] font-bold text-[#0F172A] transition-colors hover:bg-[#4BB5F0] active:bg-[#38A7E5] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2 cursor-pointer"
                  >
                    {isSubmitting ? "Memproses..." : "Masuk"}
                  </button>
                </form>

                {/* Registration link */}
                <p className="mt-3.5 text-center text-[13px] text-[#374151]">
                  Belum punya akun? daftar{" "}
                  <Link
                    href="/registration"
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
                  onClick={handleGoogleLogin}
                  disabled={isGoogleLoading || isSubmitting}
                  className="flex w-full items-center justify-center gap-2.5 rounded-[12px] border border-[#374151]/80 bg-white px-6 py-2.5 text-[13px] font-bold text-[#111827] transition-colors hover:bg-[#F9FAFB] active:bg-[#F3F4F6] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2 cursor-pointer"
                >
                  <FcGoogle className="h-7 w-7" />
                  <span>
                    {isGoogleLoading
                      ? "Mengalihkan ke Google..."
                      : "Masuk dengan Google"}
                  </span>
                </button>
          </div>
        </section>
      </div>
    </main>
  );
}
