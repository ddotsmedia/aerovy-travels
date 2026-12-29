import "server-only";
import { notFound } from "next/navigation";
import { getAll } from "./store";
import { hiddenPaths, mergePages, type SitePage } from "../pages";

export async function getPages(): Promise<SitePage[]> {
  return mergePages(await getAll("pages"));
}
export async function getHiddenPaths(): Promise<string[]> {
  return hiddenPaths(await getPages());
}
/** Route guard: 404 when the admin has hidden the page. */
export async function guardPage(id: string) {
  const p = (await getPages()).find((x) => x.id === id);
  if (p && !p.visible) notFound();
}
export async function getPage(id: string): Promise<SitePage> {
  const p = (await getPages()).find((x) => x.id === id);
  if (!p) throw new Error(`Unknown page ${id}`);
  return p;
}
