"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Megaphone,
  Percent,
  LayoutDashboard,
  CalendarCheck,
  Map,
  Package,
  Users,
  Star,
  MessageSquare,
  BarChart3,
  Settings,
  Menu,
  X,
  Bell,
  LogOut,
  FileText,
  Tag,
  UserCog,
  Plane,
  Search,
  Globe,
  ListChecks,
  CalendarDays,
} from "lucide-react";
import { Button } from "@aerovy/ui";
import { AdminToaster } from "@/components/admin/toaster";
import { ResponsiveTables } from "@/components/admin/responsive-tables";
import { useNotificationStore, unreadCount } from "@/lib/store/notifications";

// Screens backed by lib/admin/mock.ts or localStorage (not the live website data).
const SAMPLE_SCREENS = [
  "/admin/bookings",
  "/admin/customers",
  "/admin/staff",
  "/admin/reports",
  "/admin/analytics",
  "/admin/experiences",
  "/admin/settings",
];
const isSampleScreen = (p: string) =>
  p === "/admin/promotions" || SAMPLE_SCREENS.some((s) => p.startsWith(s));

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/admin/experiences", label: "Experiences", icon: Map },
  { href: "/admin/packages", label: "Packages", icon: Package },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/reports", label: "Reports", icon: FileText },
  { href: "/admin/promotions", label: "Promo codes", icon: Tag },
  { href: "/admin/promotions/messages", label: "Ticker & banners", icon: Megaphone },
  { href: "/admin/deals", label: "Deals", icon: Percent },
  { href: "/admin/pages", label: "Pages", icon: Globe },
  { href: "/admin/listings", label: "Listings", icon: ListChecks },
  { href: "/admin/holidays", label: "Holidays", icon: CalendarDays },
  { href: "/admin/routes", label: "Flight routes", icon: Plane },
  { href: "/admin/seo", label: "SEO", icon: Search },
  { href: "/admin/staff", label: "Staff", icon: UserCog },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

const adminStyles = `
  .admin-dark { background-color: #3A0F1A; color: white; }
  .admin-sidebar { background-color: #6B1E2E; border-color: rgba(255,255,255,0.1); }
  .admin-card { background-color: #4A1420; border-color: rgba(255,255,255,0.1); }
  .admin-input { background-color: #3A0F1A; border-color: rgba(255,255,255,0.1); color: white; }
  .admin-input:focus { border-color: #D4B483; }
  .admin-accent { color: #D4B483; }
  .admin-accent-bg { background-color: rgba(205, 160, 32, 0.15); }
  .admin-button { background-color: #D4B483; color: black; }
  .admin-button:hover { background-color: rgba(205, 160, 32, 0.9); }
  .admin-text-muted { color: rgba(255,255,255,0.6); }
  .admin-text-secondary { color: rgba(255,255,255,0.7); }
  .admin-border { border-color: rgba(255,255,255,0.1); }

  /* ---- Responsive (touch: phones and tablets < 1024px) ---- */
  @media (max-width: 1023px) {
    .admin-dark :where(button, select, textarea, summary, [role="button"], input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"])) {
      min-height: 44px;
    }
    .admin-dark :where(button, [role="button"]) { min-width: 44px; }
    .admin-dark :where(input, select, textarea) { font-size: 16px; max-width: 100%; }
    .admin-dark :where(input[type="checkbox"], input[type="radio"]) { width: 24px; height: 24px; margin: 10px; }
    .admin-dark a:not(.flex):not(.block):not(.grid):not(.inline-flex) {
      display: inline-flex; align-items: center; min-height: 44px; min-width: 44px;
    }
    .admin-dark a.flex, .admin-dark a.inline-flex, .admin-dark a.block { min-height: 44px; }
    .admin-dark a[aria-label^="Notifications"] { min-width: 44px; justify-content: center; }
    .admin-dark main h1, .admin-dark main h2 { overflow-wrap: anywhere; }
    .admin-dark main :where(img, svg, video, canvas) { max-width: 100%; }

    /* Tables become stacked cards. data-label is set by <ResponsiveTables/>. */
    .admin-dark main table, .admin-dark main tbody { display: block; width: 100%; }
    .admin-dark main thead { display: none; }
    .admin-dark main tbody { padding: 12px; }
    .admin-dark main tr {
      display: block; margin: 0 0 12px; padding: 4px 0;
      border: 1px solid rgba(255,255,255,0.1); border-radius: 12px;
      background-color: rgba(255,255,255,0.03);
    }
    .admin-dark main td {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 8px 16px !important; text-align: end !important; min-width: 0;
      overflow-wrap: anywhere; border: 0;
    }
    .admin-dark main td[data-label]::before {
      content: attr(data-label); flex: none; max-width: 45%; text-align: start;
      font-size: 12px; font-weight: 500; letter-spacing: .04em; text-transform: uppercase;
      color: rgba(255,255,255,0.6);
    }
    .admin-dark main td[colspan] { display: block; text-align: center !important; }
    .admin-dark main td > div.flex { flex-wrap: wrap; gap: 8px; }
    .admin-dark main .overflow-x-auto { overflow-x: visible; }
  }
  @media (prefers-reduced-motion: reduce) {
    .admin-dark * { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }
  }
`;

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Admin" className="flex-1 space-y-2 overflow-y-auto p-4 md:space-y-1">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-base no-underline transition-colors motion-reduce:transition-none md:min-h-0 md:text-sm ${
              isActive ? "admin-accent-bg admin-accent" : "admin-text-secondary hover:bg-white/5"
            }`}
            onClick={onNavigate}
          >
            <item.icon className="size-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const notifications = useNotificationStore((s) => s.items);
  const unread = unreadCount(notifications);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  // Close on route change.
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Scroll lock, focus in / restore, Esc, focus trap, close when reaching desktop width.
  useEffect(() => {
    if (!drawerOpen) return;
    const trigger = menuBtnRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setDrawerOpen(false);
        return;
      }
      if (e.key !== "Tab" || !drawerRef.current) return;
      const f = drawerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (f.length === 0) return;
      const first = f[0]!;
      const last = f[f.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => {
      if (mq.matches) setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      trigger?.focus();
    };
  }, [drawerOpen]);

  // Access control lives in middleware.ts (signed httpOnly session cookie).
  // This layout only handles presentation.
  if (pathname.includes("/login")) {
    return (
      <>
        <style>{adminStyles}</style>
        {children}
      </>
    );
  }

  const title = pathname.split("/").pop() || "Dashboard";
  const logo = (
    <Image
      src="/brand/aerovy-logo-white.svg"
      alt="Aerovy Travels"
      width={70}
      height={50}
      className="h-12 w-auto"
    />
  );

  async function logout() {
    try {
      await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" });
    } finally {
      // Clear the legacy client-side flag from before server auth.
      try {
        localStorage.removeItem("aerovy_admin_token");
      } catch {
        // Storage may be blocked; the cookie is what matters.
      }
      router.replace("/admin/login");
      router.refresh();
    }
  }

  return (
    <>
      <style>{adminStyles}</style>
      <div className="admin-dark flex h-dvh overflow-hidden">
        {/* Persistent sidebar (>= md) */}
        <aside className="admin-sidebar hidden h-full w-64 shrink-0 md:block">
          <div className="admin-border flex h-full flex-col border-e">
            <div className="admin-border border-b px-6 py-4">
              {logo}
              <span className="sr-only">Aerovy Admin</span>
            </div>
            <NavLinks pathname={pathname} />
          </div>
        </aside>

        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="admin-sidebar admin-border sticky top-0 z-30 border-b px-4 py-2 md:px-6 md:py-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2 md:gap-4">
                <button
                  ref={menuBtnRef}
                  type="button"
                  aria-label="Open menu"
                  aria-haspopup="dialog"
                  aria-expanded={drawerOpen}
                  aria-controls="admin-drawer"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-white/5 md:hidden"
                >
                  <Menu className="size-5" aria-hidden="true" />
                </button>
                <Image
                  src="/brand/aerovy-logo-white.svg"
                  alt=""
                  width={70}
                  height={50}
                  className="h-9 w-auto shrink-0 md:hidden"
                />
                <h2 className="truncate text-base font-semibold capitalize md:text-lg">{title}</h2>
              </div>
              <div className="flex shrink-0 items-center gap-2 md:gap-4">
                <Link
                  href="/admin/notifications"
                  aria-label={`Notifications, ${unread} unread`}
                  className="relative inline-flex size-11 items-center justify-center rounded-md hover:bg-white/5 md:size-9"
                >
                  <Bell className="size-4" aria-hidden="true" />
                  {unread > 0 && (
                    <span className="admin-button absolute -end-0.5 -top-0.5 min-w-[18px] rounded-full px-1 text-center text-[10px] leading-[18px] font-bold">
                      {unread}
                    </span>
                  )}
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="min-h-11 md:min-h-0"
                  aria-label="Logout"
                  onClick={logout}
                >
                  <LogOut className="size-4 md:me-2" aria-hidden="true" />
                  <span className="hidden md:inline">Logout</span>
                </Button>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-x-hidden overflow-y-auto">
            <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:p-6">
              {isSampleScreen(pathname) && (
                <p
                  role="note"
                  className="admin-accent-bg admin-accent mb-4 rounded-md px-4 py-2 text-sm"
                >
                  Sample screen: changes here do not affect the website
                </p>
              )}
              {children}
            </div>
          </main>
          <AdminToaster />
        </div>

        {/* Mobile drawer (< md), slides in from the end side */}
        <div
          className={`fixed inset-0 z-40 bg-black/50 transition-opacity motion-reduce:transition-none md:hidden ${
            drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          onClick={closeDrawer}
          aria-hidden="true"
        />
        <aside
          id="admin-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal={drawerOpen ? "true" : undefined}
          aria-label="Navigation menu"
          aria-hidden={drawerOpen ? undefined : true}
          className={`admin-sidebar fixed inset-y-0 end-0 z-50 flex w-72 max-w-[85vw] flex-col pb-[env(safe-area-inset-bottom)] transition-[transform,visibility] duration-200 motion-reduce:transition-none md:hidden ${
            drawerOpen
              ? "visible translate-x-0"
              : "invisible translate-x-full rtl:-translate-x-full"
          }`}
        >
          <div className="admin-border flex items-center justify-between border-b px-4 py-2">
            {logo}
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close menu"
              onClick={closeDrawer}
              className="inline-flex size-11 items-center justify-center rounded-md hover:bg-white/5"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <NavLinks pathname={pathname} onNavigate={closeDrawer} />
        </aside>
        <ResponsiveTables />
      </div>
    </>
  );
}
