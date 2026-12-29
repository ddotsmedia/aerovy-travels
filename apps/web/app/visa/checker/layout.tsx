import { guardPage } from "@/lib/server/pages";

// Hidden in admin (Pages) -> 404.
export default async function Layout({ children }: { children: React.ReactNode }) {
  await guardPage("visa-checker");
  return children;
}
