"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui";
import { LayoutDashboard, Inbox, FolderOpen, FileText, Settings, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Enquiries", href: "/admin/enquiries", icon: Inbox },
  { name: "Portfolio", href: "/admin/portfolio", icon: FolderOpen },
  { name: "Insights", href: "/admin/insights", icon: FileText },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  return (
    <div className="flex min-h-screen bg-light-bg">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 bg-white border-r border-border transition-all duration-300 flex flex-col",
          sidebarCollapsed ? "w-16" : "w-64",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        aria-label="Admin navigation"
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-border">
          {!sidebarCollapsed && (
            <Link href="/admin" className="flex items-center gap-2" aria-label="Admin Dashboard">
              <span className="text-xl font-black text-navy">VERVE</span>
              <span className="text-xl font-black text-orange">VECTOR</span>
            </Link>
          )}
          <button
            type="button"
            className="p-2 rounded-lg hover:bg-light-bg transition-colors lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            className={cn("p-2 rounded-lg hover:bg-light-bg transition-colors", sidebarCollapsed && "lg:block", !sidebarCollapsed && "lg:hidden")}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!sidebarCollapsed}
          >
            {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-orange/10 text-orange"
                    : "text-charcoal hover:bg-light-bg hover:text-orange",
                  sidebarCollapsed && "justify-center"
                )}
                aria-current={isActive ? "page" : undefined}
                title={sidebarCollapsed ? item.name : undefined}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                {!sidebarCollapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-charcoal hover:bg-light-bg hover:text-orange transition-colors",
              sidebarCollapsed && "justify-center"
            )}
            title={sidebarCollapsed ? "View Website" : undefined}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LayoutDashboard className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span>View Website</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className={cn("flex-1 flex flex-col min-w-0 lg:ml-0", sidebarCollapsed ? "lg:ml-16" : "lg:ml-64")}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-border">
          <div className="flex h-16 items-center justify-between px-4 lg:px-6">
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg hover:bg-light-bg transition-colors"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              aria-expanded={sidebarOpen}
              aria-controls="sidebar"
            >
              <LayoutDashboard className="w-6 h-6" />
            </button>

            <div className="flex-1 lg:flex-none" />

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-text-secondary">
                <span>Admin</span>
              </div>
              <Link
                href="/api/auth/signout"
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-charcoal hover:bg-light-bg hover:text-orange rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Sign Out</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}