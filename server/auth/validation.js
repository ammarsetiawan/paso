const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Memvalidasi payload login dari client.
 */
export function validateLoginPayload(payload) {
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const password = typeof payload?.password === "string" ? payload.password : "";
  const fieldErrors = {};

  if (!email) {
    fieldErrors.email = "E-mail wajib diisi.";
  } else if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Format e-mail tidak valid.";
  }

  if (!password) {
    fieldErrors.password = "Password wajib diisi.";
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    data: { email, password },
    fieldErrors,
  };
}

/**
 * Memvalidasi payload registrasi dari client.
 */
export function validateRegisterPayload(payload) {
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const password = typeof payload?.password === "string" ? payload.password : "";
  const rawFullName =
    typeof payload?.fullName === "string" ? payload.fullName.trim() : "";
  const fallbackFirstName =
    typeof payload?.firstName === "string" ? payload.firstName.trim() : "";
  const fallbackLastName =
    typeof payload?.lastName === "string" ? payload.lastName.trim() : "";
  const fullName =
    rawFullName || `${fallbackFirstName} ${fallbackLastName}`.trim();
  const username =
    typeof payload?.username === "string" ? payload.username.trim() : "";
  const agreed = Boolean(payload?.agreed);

  const fieldErrors = {};

  if (!email) {
    fieldErrors.email = "E-mail wajib diisi.";
  } else if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Format e-mail tidak valid.";
  }

  if (!password) {
    fieldErrors.password = "Password wajib diisi.";
  } else if (password.length < 8) {
    fieldErrors.password = "Password minimal 8 karakter.";
  }

  if (!fullName) {
    fieldErrors.fullName = "Nama lengkap wajib diisi.";
  }

  if (!username) {
    fieldErrors.username = "Username wajib diisi.";
  } else if (username.length < 3) {
    fieldErrors.username = "Username minimal 3 karakter.";
  } else if (/\s/.test(username)) {
    fieldErrors.username = "Username tidak boleh mengandung spasi.";
  }

  if (!agreed) {
    fieldErrors.agreed =
      "Kamu harus menyetujui syarat dan ketentuan yang berlaku.";
  }

  const nameParts = fullName ? fullName.split(/\s+/) : [];
  const firstName = nameParts[0] || "";
  const lastName = nameParts.slice(1).join(" ");

  return {
    valid: Object.keys(fieldErrors).length === 0,
    data: {
      email,
      password,
      firstName,
      lastName,
      fullName,
      username,
      agreed,
    },
    fieldErrors,
  };
}

/**
 * Menyaring field user Supabase agar hanya data aman yang dikirim ke client.
 */
export function sanitizeUser(user) {
  if (!user) return null;
  const meta = user.user_metadata ?? {};
  const firstName = meta.first_name || "";
  const lastName = meta.last_name || "";
  const fullName =
    meta.full_name ||
    meta.name ||
    `${firstName} ${lastName}`.trim() ||
    user.email ||
    "";

  return {
    id: user.id,
    email: user.email ?? "",
    firstName,
    lastName,
    fullName,
    username: meta.username || "",
    emailConfirmedAt: user.email_confirmed_at ?? null,
  };
}

/**
 * Memetakan error Supabase Auth menjadi status HTTP dan pesan Bahasa Indonesia yang jelas.
 */
export function mapSupabaseAuthError(error) {
  const rawMessage = error?.message || "Terjadi kesalahan autentikasi.";
  const normalized = rawMessage.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return {
      status: 401,
      message: "E-mail atau password salah.",
    };
  }

  if (normalized.includes("email not confirmed")) {
    return {
      status: 403,
      message:
        "E-mail belum diverifikasi. Silakan cek kotak masuk e-mail kamu terlebih dahulu.",
    };
  }

  if (
    normalized.includes("user already registered") ||
    normalized.includes("already been registered")
  ) {
    return {
      status: 409,
      message: "E-mail sudah terdaftar. Silakan masuk dengan akun tersebut.",
      fieldErrors: { email: "E-mail sudah terdaftar." },
    };
  }

  if (normalized.includes("password")) {
    return {
      status: 400,
      message: "Password tidak memenuhi persyaratan keamanan Supabase.",
      fieldErrors: { password: rawMessage },
    };
  }

  if (normalized.includes("rate limit") || error?.status === 429) {
    return {
      status: 429,
      message: "Terlalu banyak percobaan. Silakan tunggu beberapa saat lagi.",
    };
  }

  return {
    status: error?.status && error.status >= 400 ? error.status : 400,
    message: rawMessage,
  };
}
