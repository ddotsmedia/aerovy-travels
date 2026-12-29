"use client";

import { createContext, useContext, type ReactNode } from "react";

export type MenuPage = { href: string; en: string; ar: string };
type Value = { hidden: string[]; menu: MenuPage[] };

const Ctx = createContext<Value>({ hidden: [], menu: [] });

/** Hidden page paths and the "More" menu, from the root layout. */
export function PagesProvider({ value, children }: { value: Value; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const usePages = () => useContext(Ctx);
