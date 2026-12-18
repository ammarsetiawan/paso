"use client";

import { useCallback, useEffect, useState } from "react";

const BOOKMARKS_STORAGE_KEY = "paso_bookmarked_lomba";
const BOOKMARKS_EVENT = "paso-bookmarks-changed";

function readBookmarksFromStorage() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBookmarksToStorage(ids) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Abaikan jika storage penuh atau diblokir oleh browser.
  }
}

/**
 * Shared client hook for reading and toggling persisted competition bookmarks.
 */
export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  useEffect(() => {
    setBookmarkedIds(readBookmarksFromStorage());

    const syncFromStorage = () => {
      setBookmarkedIds(readBookmarksFromStorage());
    };

    window.addEventListener("storage", syncFromStorage);
    window.addEventListener(BOOKMARKS_EVENT, syncFromStorage);
    return () => {
      window.removeEventListener("storage", syncFromStorage);
      window.removeEventListener(BOOKMARKS_EVENT, syncFromStorage);
    };
  }, []);

  const toggleBookmark = useCallback((id) => {
    const current = readBookmarksFromStorage();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];

    writeBookmarksToStorage(next);
    setBookmarkedIds(next);
    window.dispatchEvent(new Event(BOOKMARKS_EVENT));
  }, []);

  return { bookmarkedIds, toggleBookmark };
}
