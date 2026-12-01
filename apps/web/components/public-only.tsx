"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Renders the public site chrome (header, footer, banners) everywhere except the admin area. */
export function PublicOnly({ children }: { children: ReactNode }) {
  return usePathname().startsWith("/admin") ? null : <>{children}</>;
}
