import { NextResponse } from "next/server";
import { createSupabaseRouteClient } from "../supabase/client";
import {
  mapSupabaseAuthError,
  sanitizeUser,
  validateLoginPayload,
  validateRegisterPayload,
} from "./validation";

async function parseJsonBody(request) {
  try {
    return { data: await request.json(), error: null };
  } catch {
    return { data: null, error: "Format request JSON tidak valid." };
  }
}

async function withRouteClient(request, handler) {
  try {
    const routeClient = createSupabaseRouteClient(request);
    return await handler(routeClient);
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error?.message || "Terjadi kesalahan pada server autentikasi.",
      },
      { status: 500 }
    );
  }
}

function resolveSafeNextPath(nextParam) {
  if (typeof nextParam === "string" && nextParam.startsWith("/")) {
    return nextParam;
  }
  return "/";
}

/**
 * POST /api/auth/login
 * Autentikasi user dengan e-mail dan password via Supabase Auth.
 */
export async function handleLogin(request) {
  const { data: body, error: parseError } = await parseJsonBody(request);
  if (parseError) {
    return NextResponse.json({ message: parseError }, { status: 400 });
  }

  const validation = validateLoginPayload(body);
  if (!validation.valid) {
    return NextResponse.json(
      {
        message: "Data masuk tidak valid.",
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  return withRouteClient(request, async ({ supabase, json }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: validation.data.email,
      password: validation.data.password,
    });

    if (error) {
      const mapped = mapSupabaseAuthError(error);
      return json(
        {
          message: mapped.message,
          fieldErrors: mapped.fieldErrors,
        },
        { status: mapped.status }
      );
    }

    return json(
      {
        message: "Berhasil masuk.",
        user: sanitizeUser(data.user),
      },
      { status: 200 }
    );
  });
}

/**
 * POST /api/auth/register
 * Mendaftarkan akun baru di Supabase Auth beserta metadata nama & username.
 */
export async function handleRegister(request) {
  const { data: body, error: parseError } = await parseJsonBody(request);
  if (parseError) {
    return NextResponse.json({ message: parseError }, { status: 400 });
  }

  const validation = validateRegisterPayload(body);
  if (!validation.valid) {
    return NextResponse.json(
      {
        message: "Data pendaftaran tidak valid.",
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  return withRouteClient(request, async ({ supabase, json }) => {
    const origin = request.nextUrl.origin;
    const { data, error } = await supabase.auth.signUp({
      email: validation.data.email,
      password: validation.data.password,
      options: {
        emailRedirectTo: `${origin}/api/auth/callback?next=/login`,
        data: {
          first_name: validation.data.firstName,
          last_name: validation.data.lastName,
          full_name: validation.data.fullName,
          username: validation.data.username,
        },
      },
    });

    if (error) {
      const mapped = mapSupabaseAuthError(error);
      return json(
        {
          message: mapped.message,
          fieldErrors: mapped.fieldErrors,
        },
        { status: mapped.status }
      );
    }

    // Ketika email confirmation aktif dan email sudah terdaftar, Supabase mengembalikan identities kosong.
    if (Array.isArray(data.user?.identities) && data.user.identities.length === 0) {
      return json(
        {
          message:
            "E-mail sudah terdaftar. Silakan masuk atau gunakan e-mail lain.",
          fieldErrors: { email: "E-mail sudah terdaftar." },
        },
        { status: 409 }
      );
    }

    const requiresEmailConfirmation = Boolean(data.user && !data.session);

    return json(
      {
        message: requiresEmailConfirmation
          ? "Pendaftaran berhasil! Silakan cek e-mail kamu untuk verifikasi akun."
          : "Pendaftaran berhasil! Akun barumu sudah siap digunakan.",
        requiresEmailConfirmation,
        user: sanitizeUser(data.user),
      },
      { status: 201 }
    );
  });
}

/**
 * POST /api/auth/logout
 * Mengakhiri sesi user di Supabase Auth dan menghapus cookie sesi.
 */
export async function handleLogout(request) {
  return withRouteClient(request, async ({ supabase, json }) => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      return json(
        { message: error.message || "Gagal keluar dari akun." },
        { status: 500 }
      );
    }

    return json({ message: "Berhasil keluar." }, { status: 200 });
  });
}

/**
 * GET /api/auth/me
 * Mengambil profil user aktif yang terverifikasi oleh server Supabase.
 */
export async function handleGetSession(request) {
  return withRouteClient(request, async ({ supabase, json }) => {
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
      return json({ user: null }, { status: 401 });
    }

    return json({ user: sanitizeUser(data.user) }, { status: 200 });
  });
}

/**
 * POST /api/auth/google
 * Memulai alur OAuth Google dari server agar cookie PKCE tersimpan dengan aman.
 */
export async function handleGoogleOAuth(request) {
  const { data: body } = await parseJsonBody(request);
  const nextPath = resolveSafeNextPath(body?.next);

  return withRouteClient(request, async ({ supabase, json }) => {
    const origin = request.nextUrl.origin;
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${origin}/api/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });

    if (error || !data?.url) {
      return json(
        {
          message:
            error?.message || "Gagal memulai autentikasi dengan Google.",
        },
        { status: 400 }
      );
    }

    return json({ url: data.url }, { status: 200 });
  });
}

/**
 * GET /api/auth/callback
 * Menukar OAuth authorization code atau email confirmation code menjadi sesi Supabase.
 */
export async function handleOAuthCallback(request) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const nextPath = resolveSafeNextPath(searchParams.get("next"));

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=missing_code", origin)
    );
  }

  return withRouteClient(request, async ({ supabase, redirect }) => {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return redirect(new URL("/login?error=auth_callback_failed", origin));
    }

    return redirect(new URL(nextPath, origin));
  });
}
