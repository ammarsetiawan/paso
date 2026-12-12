import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { getSupabaseConfig } from "./config";

const PUBLIC_PAGE_PREFIXES = ["/login", "/registration"];

function isAuthPage(pathname) {
  return PUBLIC_PAGE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function isPublicRoute(pathname) {
  if (pathname.startsWith("/api/auth/")) {
    return true;
  }

  return isAuthPage(pathname);
}

function copyCookies(fromResponse, toResponse) {
  fromResponse.cookies.getAll().forEach((cookie) => {
    toResponse.cookies.set(cookie);
  });
  return toResponse;
}

function redirectTo(path, request, currentResponse) {
  const targetUrl = new URL(path, request.url);
  const redirectResponse = NextResponse.redirect(targetUrl);
  return currentResponse ? copyCookies(currentResponse, redirectResponse) : redirectResponse;
}

/**
 * Menyegarkan token sesi Supabase dan melindungi halaman non-publik melalui Next.js Proxy (`next/server`).
 * User yang belum login akan diarahkan kembali ke `/login`.
 */
export async function updateSession(request) {
  const { pathname } = request.nextUrl;
  const isPublic = isPublicRoute(pathname);

  let response = NextResponse.next({
    request,
  });

  // Jika env belum diisi, tetap lindungi halaman non-publik agar diarahkan ke /login.
  let config;
  try {
    config = getSupabaseConfig();
  } catch {
    if (!isPublic) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
      }
      return redirectTo("/login", request, response);
    }
    return response;
  }

  const supabase = createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });

        response = NextResponse.next({
          request,
        });

        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  // Memanggil getUser() agar sesi tervalidasi dan token yang kedaluwarsa otomatis diperbarui.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isPublic) {
    if (pathname.startsWith("/api/")) {
      return copyCookies(
        response,
        NextResponse.json({ message: "Unauthorized" }, { status: 401 })
      );
    }
    return redirectTo("/login", request, response);
  }

  if (user && isAuthPage(pathname)) {
    return redirectTo("/", request, response);
  }

  return response;
}
