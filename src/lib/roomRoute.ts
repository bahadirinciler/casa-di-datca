import { useEffect, useState } from "react";

/**
 * Oda sayfaları adres çubuğunda "#oda/<slug>" olarak açılır:
 * paylaşılabilir, tarayıcının geri tuşuyla kapanır, sunucu ayarı gerektirmez.
 */
const PREFIX = "#oda/";

const readSlug = () => (typeof window === "undefined" ? null : window.location.hash.startsWith(PREFIX) ? decodeURIComponent(window.location.hash.slice(PREFIX.length)) : null);

export function useRoomSlug() {
  const [slug, setSlug] = useState<string | null>(readSlug);
  useEffect(() => {
    const on = () => setSlug(readSlug());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return slug;
}

export const roomHref = (slug: string) => `${PREFIX}${slug}`;

/** Oda sayfasını kapatır ve Odalar bölümüne döner */
export function closeRoom() {
  window.location.hash = "odalar";
}
