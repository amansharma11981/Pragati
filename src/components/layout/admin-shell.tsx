"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  FileSearch,
  LayoutDashboard,
  Menu,
  Settings,
  ShieldAlert,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "cn";

const ADMIN_NAV = [
  { href: "/admin", label: "Platform Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users & Progress", icon: Users },
  { href: "/admin/analytics", label: "Platform Analytics", icon: Activity },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: FileSearch },
  { href: "/admin/settings", label: "Platform Settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  function renderNav(onNavigate?: () => void) {
    return (
      <nav aria-label="Admin navigation" className="flex flex-1 flex-col gap-1 px-3 py-4">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-slate-900 text-white dark:bg-primary dark:text-primary-foreground"
                  : "text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white",
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <div className="mt-auto border-t border-slate-200 pt-4 dark:border-slate-800">
          <Link
            href="/dashboard"
            onClick={onNavigate}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="size-3.5" /> Return to Learner App
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-100/80 text-foreground dark:bg-[#070b14]">
      {/* Visually Separate Admin Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
          <BrandLogo href="/admin" subtitle="Control Plane" badgeText="Admin" />
        </div>
        {renderNav()}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90 sm:px-6">
          <div className="flex items-center gap-3">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="lg:hidden"
                    aria-label="Open admin navigation"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <SheetHeader className="border-b border-border px-5 py-4">
                  <SheetTitle>
                    <BrandLogo href="/admin" subtitle="Control Plane" badgeText="Admin" />
                  </SheetTitle>
                </SheetHeader>
                {renderNav(() => setMobileOpen(false))}
              </SheetContent>
            </Sheet>

            <Badge
              variant="outline"
              className="max-w-[210px] truncate gap-1.5 border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 sm:max-w-none"
            >
              <ShieldAlert className="size-3.5 shrink-0" />
              <span className="truncate">
                Restricted Admin Console (RBAC Enforcement Pending Backend)
              </span>
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="hidden sm:inline-flex">
                Learner App
              </Button>
            </Link>
            <ThemeSwitcher compact />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
