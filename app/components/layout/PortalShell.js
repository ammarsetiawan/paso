"use client";

import { usePathname, useRouter } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import {
  clearCachedUser,
  getCachedUser,
  setCachedUser,
} from "@/lib/auth-cache";
import { useBookmarks } from "@/lib/bookmarks";
import { INFO_CONTENT } from "../lomba/data";
import InfoModal from "../lomba/InfoModal";
import Footer from "./Footer";
import Navbar from "./Navbar";

function resolveActiveNav(pathname) {
  if (pathname?.startsWith("/request")) return "request";
  if (pathname?.startsWith("/bookmark")) return "bookmark";
  return "info";
}

function PortalNavbar({ onCloseProfile, ...navbarProps }) {
  const pathname = usePathname();

  useEffect(() => {
    onCloseProfile();
  }, [pathname, onCloseProfile]);

  return (
    <Navbar
      activeNav={resolveActiveNav(pathname)}
      onCloseProfile={onCloseProfile}
      {...navbarProps}
    />
  );
}

/**
 * Shared portal shell providing Navbar, user profile hydration, Footer, and InfoModal.
 */
export default function PortalShell({ children }) {
  const router = useRouter();
  const { bookmarkedIds } = useBookmarks();

  const [currentUser, setCurrentUser] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [infoModalKey, setInfoModalKey] = useState(null);

  useEffect(() => {
    const cachedUser = getCachedUser();
    if (cachedUser) {
      setCurrentUser(cachedUser);
    }

    const controller = new AbortController();
    fetch("/api/auth/me", { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (data?.user) {
          setCurrentUser(data.user);
          setCachedUser(data.user);
        }
      })
      .catch((error) => {
        if (error?.name !== "AbortError") {
          // Biarkan fallback ke cache lokal jika request gagal.
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setInfoModalKey(null);
        setIsProfileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const displayName = currentUser
    ? currentUser.fullName?.trim() ||
      [currentUser.firstName, currentUser.lastName]
        .filter(Boolean)
        .join(" ")
        .trim() ||
      currentUser.username?.trim() ||
      currentUser.email?.split("@")[0] ||
      "Pengguna"
    : "Memuat...";

  const userInitials = currentUser
    ? displayName.replace(/\s+/g, "").slice(0, 2).toUpperCase() || "PG"
    : "..";

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      clearCachedUser();
      setIsProfileOpen(false);
      setIsLoggingOut(false);
      router.replace("/login");
      router.refresh();
    }
  };

  const handleCloseProfile = useCallback(() => {
    setIsProfileOpen(false);
  }, []);

  const navbarProps = {
    bookmarkCount: bookmarkedIds.length,
    displayName,
    userInitials,
    isProfileOpen,
    onToggleProfile: () => setIsProfileOpen((prev) => !prev),
    onCloseProfile: handleCloseProfile,
    isLoggingOut,
    onLogout: handleLogout,
  };

  return (
    <div className="flex min-h-screen flex-col bg-white pb-24 text-[#111827] md:pb-0">
      <Suspense fallback={<Navbar activeNav="info" {...navbarProps} />}>
        <PortalNavbar {...navbarProps} />
      </Suspense>

      <main className="flex-1">{children}</main>

      <Footer onOpenInfoModal={setInfoModalKey} />

      <InfoModal
        info={infoModalKey ? INFO_CONTENT[infoModalKey] : null}
        onClose={() => setInfoModalKey(null)}
      />
    </div>
  );
}
