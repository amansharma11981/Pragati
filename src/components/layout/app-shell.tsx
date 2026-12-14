"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  BarChart3,
  Bell,
  CalendarDays,
  CheckCheck,
  Flame,
  LayoutDashboard,
  ListVideo,
  LogOut,
  Menu,
  PlaySquare,
  Plus,
  Search,
  Settings,
  Shield,
  Sparkles,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { PlaylistImportDialog } from "@/components/playlists/playlist-import-dialog";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  FIXTURE_NOTIFICATIONS,
  FIXTURE_PLAYLISTS,
  FIXTURE_USER_PROFILE,
} from "@/lib/fixtures/learntrack-fixtures";
import { cn } from "cn";

const SIDEBAR_NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/learn", label: "My Learning", icon: PlaySquare },
  { href: "/playlists", label: "Playlists", icon: ListVideo },
  { href: "/planner", label: "Study Planner", icon: CalendarDays },
  { href: "/habits", label: "Habits", icon: Flame },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/achievements", label: "Achievements", icon: Award },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [importOpen, setImportOpen] = React.useState(false);
  const [notifications, setNotifications] = React.useState(FIXTURE_NOTIFICATIONS);

  const unreadCount = notifications.filter((item) => !item.isRead).length;

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredSearchResults = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const playlistMatches = FIXTURE_PLAYLISTS.filter(
      (pl) =>
        !q ||
        pl.title.toLowerCase().includes(q) ||
        pl.category.toLowerCase().includes(q) ||
        pl.channelTitle.toLowerCase().includes(q),
    ).map((pl) => ({
      id: pl.id,
      title: pl.title,
      subtitle: `${pl.category} · ${pl.lectures.length} lectures`,
      href: `/playlists/${pl.id}`,
    }));

    const navMatches = SIDEBAR_NAV.filter(
      (item) => !q || item.label.toLowerCase().includes(q),
    ).map((item) => ({
      id: item.href,
      title: item.label,
      subtitle: "Workspace section",
      href: item.href,
    }));

    return [...playlistMatches, ...navMatches].slice(0, 8);
  }, [searchQuery]);

  function markAllNotificationsRead() {
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
  }

  function renderSidebarLinks(onNavigate?: () => void) {
    return (
      <nav aria-label="Workspace navigation" className="flex flex-1 flex-col gap-1 px-3 py-4">
        {SIDEBAR_NAV.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <div className="mt-auto space-y-2 border-t border-sidebar-border pt-4">
          <div className="rounded-xl border border-border bg-muted/40 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">Daily Target</span>
              <span className="font-mono text-success">
                {FIXTURE_USER_PROFILE.todayStudyMinutes}/{FIXTURE_USER_PROFILE.dailyStudyGoalMinutes}m
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-success"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(
                      (FIXTURE_USER_PROFILE.todayStudyMinutes /
                        FIXTURE_USER_PROFILE.dailyStudyGoalMinutes) *
                        100,
                    ),
                  )}%`,
                }}
              />
            </div>
          </div>
          <Link
            href="/admin"
            onClick={onNavigate}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Shield className="size-3.5" />
            <span>Admin Console</span>
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="flex h-16 items-center border-b border-sidebar-border px-5">
          <BrandLogo href="/dashboard" subtitle="Learning Workspace" />
        </div>
        {renderSidebarLinks()}
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-2 border-b border-border bg-background/90 px-3 backdrop-blur-md sm:gap-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            {/* Mobile Drawer Trigger */}
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="lg:hidden"
                    aria-label="Open workspace navigation"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <SheetHeader className="border-b border-border px-5 py-4">
                  <SheetTitle>
                    <BrandLogo href="/dashboard" subtitle="Learning Workspace" />
                  </SheetTitle>
                </SheetHeader>
                {renderSidebarLinks(() => setMobileNavOpen(false))}
              </SheetContent>
            </Sheet>

            {/* Search Trigger */}
            <Button
              type="button"
              variant="outline"
              aria-label="Search workspace"
              onClick={() => setSearchOpen(true)}
              className="h-9 w-9 justify-center px-0 text-muted-foreground sm:w-64 sm:justify-between sm:px-3 md:w-72"
            >
              <span className="flex items-center gap-2 truncate text-xs sm:text-sm">
                <Search className="size-4 shrink-0" />
                <span className="hidden truncate sm:inline">Search playlists, sections...</span>
              </span>
              <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] sm:inline-block">
                Ctrl K
              </kbd>
            </Button>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Quick Add */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button size="sm" className="gap-1.5" aria-label="Quick add menu" />}
              >
                <Plus className="size-4" />
                <span className="hidden sm:inline">Quick Add</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Create or Import</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => setImportOpen(true)}>
                    <ListVideo className="size-4" />
                    <span>Import YouTube Playlist</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/habits")}>
                    <Flame className="size-4" />
                    <span>Add Daily Habit</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/planner")}>
                    <CalendarDays className="size-4" />
                    <span>Schedule Study Block</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/learn")}>
                    <Sparkles className="size-4" />
                    <span>Start Focus Timer</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="relative"
                    aria-label="Notifications"
                  />
                }
              >
                <Bell className="size-4" />
                {unreadCount > 0 ? (
                  <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                    {unreadCount}
                  </span>
                ) : null}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <div className="flex items-center justify-between px-2 py-1.5">
                  <span className="text-xs font-semibold">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                  >
                    <CheckCheck className="size-3" /> Mark all read
                  </button>
                </div>
                <DropdownMenuSeparator />
                {notifications.map((notif) => (
                  <DropdownMenuItem
                    key={notif.id}
                    onClick={() => {
                      setNotifications((prev) =>
                        prev.map((item) =>
                          item.id === notif.id ? { ...item, isRead: true } : item,
                        ),
                      );
                      router.push(notif.actionUrl);
                    }}
                    className="flex flex-col items-start gap-1 py-2.5"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-xs font-medium text-foreground">{notif.title}</span>
                      {!notif.isRead ? (
                        <Badge className="h-4 px-1.5 text-[10px]">New</Badge>
                      ) : null}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">{notif.message}</p>
                    <span className="text-[10px] text-muted-foreground">{notif.timeAgo}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <ThemeSwitcher compact />

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 pl-1.5 pr-2"
                    aria-label="User menu"
                  />
                }
              >
                <Avatar className="size-7">
                  <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                    AM
                  </AvatarFallback>
                </Avatar>
                <span className="hidden max-w-28 truncate text-xs font-medium sm:inline">
                  {FIXTURE_USER_PROFILE.name}
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-0.5">
                      <span className="text-sm font-medium text-foreground">
                        {FIXTURE_USER_PROFILE.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {FIXTURE_USER_PROFILE.email}
                      </span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/settings")}>
                    <Settings className="size-4" />
                    <span>Workspace Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/admin")}>
                    <Shield className="size-4" />
                    <span>Admin Console</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/login")}>
                    <LogOut className="size-4" />
                    <span>Sign out / Login</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Global Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Quick Jump</DialogTitle>
            <DialogDescription>
              Search imported playlists or jump directly to any workspace screen.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Input
              aria-label="Search workspace"
              placeholder="Type a playlist name, category, or page..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              autoFocus
            />
            <div className="max-h-72 space-y-1 overflow-y-auto">
              {filteredSearchResults.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No matching playlists or sections found.
                </p>
              ) : (
                filteredSearchResults.map((result) => (
                  <button
                    key={result.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                      router.push(result.href);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                  >
                    <span className="font-medium text-foreground">{result.title}</span>
                    <span className="text-xs text-muted-foreground">{result.subtitle}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <PlaylistImportDialog open={importOpen} onOpenChange={setImportOpen} hideTrigger />
    </div>
  );
}
