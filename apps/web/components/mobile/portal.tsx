"use client";

import type { ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Renders children into document.body so fixed overlays escape any parent stacking context.
 * Only use for UI that appears after user interaction (never during SSR/hydration).
 */
export function Portal({ children }: { children: ReactNode }) {
  if (typeof document === "undefined") return null;
  return createPortal(children, document.body);
}
