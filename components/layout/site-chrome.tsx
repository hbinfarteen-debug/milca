"use client";

import { usePathname } from "next/navigation";

/**
 * Routes that render as standalone posters — no site header, marquee or footer.
 * Everything else gets the normal storefront chrome.
 */
const CHROMELESS_PREFIXES = ["/coming-soon"];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const chromeless = CHROMELESS_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (chromeless) return null;

  return <>{children}</>;
}
