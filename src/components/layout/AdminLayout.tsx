import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Tag,
  Users,
  Activity,
  Settings,
  Menu,
  X,
  ChevronDown,
  Shield,
  LogOut,
  LoaderCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { sessionQueryOptions } from "@/features/auth/queries";
import { clearSession } from "@/lib/auth";
import { runtimeSettingsQueryOptions } from "@/features/settings/queries";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const nav: {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  description?: string;
  exact?: boolean;
}[] = [
  {
    to: "/",
    label: "Overview",
    description: "A summary of document activity and storage usage.",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    to: "/documents",
    label: "Documents",
    description: "All documents across the platform.",
    icon: FileText,
  },
  {
    to: "/categories",
    label: "Categories",
    description: "All categories related to documents.",
    icon: FolderOpen,
  },
  {
    to: "/tags",
    label: "Tags",
    description: "Manage tags used to organize and find documents.",
    icon: Tag,
  },
  {
    to: "/users",
    label: "Users",
    description: "Manage user access, roles, and account status.",
    icon: Users,
  },
  {
    to: "/activity",
    label: "Activity Log",
    description: "Review important actions performed across the platform.",
    icon: Activity,
  },
  {
    to: "/settings",
    label: "Settings",
    description: "Configure platform defaults, storage, and permissions.",
    icon: Settings,
  },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const session = useQuery(sessionQueryOptions());
  const runtime = useQuery(runtimeSettingsQueryOptions());
  const user = session.data?.data;
  const siteName = runtime.data?.data.general.siteName ?? "DocShelf";
  const supportEmail = runtime.data?.data.general.supportEmail;
  const permissions = runtime.data?.data.permissions ?? {};
  const visibleNav = nav.filter((item) => {
    if (item.to === "/users") return Boolean(permissions.manage_users);
    if (item.to === "/categories" || item.to === "/tags") {
      return Boolean(permissions.manage_categories);
    }
    return true;
  });
  const initials =
    user?.username
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "DS";
  const { label, description } = nav.find((item) => item.to === pathname) ?? {
    label: "Home",
    description: "",
  };
  return (
    <div className="flex min-h-screen w-full bg-surface text-foreground">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-900 text-slate-200 transition-transform duration-200",
          open ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0",
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
              <Shield className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">{siteName}</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-400">
                Admin
              </div>
            </div>
          </Link>
          <button
            className="rounded p-1 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-2">
          {visibleNav.map((item) => {
            const active = item.exact
              ? pathname === item.to
              : pathname === item.to || pathname.startsWith(item.to + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-white/10 text-white font-medium"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3">
          <div className="flex items-center gap-3 rounded-md p-2">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-white">
                {user?.username ?? "DocShelf Admin"}
              </div>
              <div className="truncate text-xs text-slate-400">
                {user?.role ?? "admin"}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur md:px-6">
          <button
            className="rounded-md p-2 text-muted-foreground hover:bg-accent lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="min-w-0 flex-1 truncate text-base font-semibold tracking-tight">
            {label}
          </h1>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 rounded-md p-1.5 pr-2 hover:bg-accent">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[11px] font-medium text-primary-foreground">
                {initials}
              </div>
              <span className="hidden text-sm font-medium sm:inline">
                {user?.username ?? "Admin"}
              </span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="text-sm font-medium">
                  {user?.username ?? "Admin"}
                </div>
                <div className="text-xs text-muted-foreground">
                  {user?.email ?? ""}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/settings">Admin settings</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/">Switch to member view</Link>
              </DropdownMenuItem>
              {supportEmail && (
                <DropdownMenuItem asChild>
                  <a href={`mailto:${supportEmail}`}>Contact support</a>
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link
                  to="/login"
                  className="text-destructive"
                  onClick={clearSession}
                >
                  <LogOut className="mr-2 h-4 w-4" /> Sign out
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl space-y-6">
            {description && (
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {label}
                  </h2>
                  {description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {description}
                    </p>
                  )}
                </div>
              </div>
            )}
            {session.isPending ? (
              <div
                className="flex min-h-64 flex-col items-center justify-center gap-3 text-muted-foreground"
                role="status"
                aria-live="polite"
              >
                <LoaderCircle className="h-8 w-8 animate-spin" />
                <p>Loading your workspace…</p>
              </div>
            ) : session.isError ? (
              <div
                className="flex min-h-64 flex-col items-center justify-center gap-3 text-center text-destructive"
                role="alert"
              >
                <p>Unable to load your session.</p>
                <button
                  type="button"
                  className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground"
                  onClick={() => session.refetch()}
                >
                  Try again
                </button>
              </div>
            ) : (
              children
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
