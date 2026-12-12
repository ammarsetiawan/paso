const AUTH_USER_CACHE_KEY = "paso_auth_user";

export function setCachedUser(user) {
  if (typeof window === "undefined" || !user) return;
  try {
    window.localStorage.setItem(
      AUTH_USER_CACHE_KEY,
      JSON.stringify({
        ...user,
        cachedAt: Date.now(),
      })
    );
  } catch {
    // Abaikan jika storage penuh atau diblokir oleh browser.
  }
}

export function getCachedUser() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_USER_CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearCachedUser() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(AUTH_USER_CACHE_KEY);
  } catch {
    // Abaikan jika storage tidak dapat diakses.
  }
}
