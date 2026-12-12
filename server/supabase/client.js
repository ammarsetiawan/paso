import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getSupabaseConfig } from "./config";

/**
 * Membuat Supabase client untuk Server Components / Server Actions
 * menggunakan cookie store bawaan Next.js (`next/headers`).
 */
export async function createSupabaseServerClient() {
  const { url, anonKey } = getSupabaseConfig();
  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Dipanggil dari Server Component read-only; aman diabaikan karena proxy.js menyegarkan sesi.
        }
      },
    },
  });
}

/**
 * Membuat Supabase client khusus Route Handler berbasis `next/server` (`NextRequest` & `NextResponse`).
 * Seluruh perubahan cookie sesi (login, register, logout, OAuth) dikumpulkan dan
 * otomatis diterapkan ke `NextResponse` yang dikembalikan.
 */
export function createSupabaseRouteClient(request) {
  const { url, anonKey } = getSupabaseConfig();
  const pendingCookies = [];

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach((cookie) => {
          pendingCookies.push(cookie);
        });
      },
    },
  });

  const applyCookies = (response) => {
    pendingCookies.forEach(({ name, value, options }) => {
      response.cookies.set(name, value, options);
    });
    return response;
  };

  const json = (body, init) => {
    const response = NextResponse.json(body, init);
    return applyCookies(response);
  };

  const redirect = (destination, init) => {
    const response = NextResponse.redirect(destination, init);
    return applyCookies(response);
  };

  return { supabase, json, redirect };
}
