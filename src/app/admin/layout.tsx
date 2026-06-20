import Link from "next/link";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <nav className="border-b bg-card px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-bold text-sm">Admin</span>
          <Link href="/admin"        className="text-sm text-muted-foreground hover:text-foreground">Packages</Link>
          <Link href="/admin/addons" className="text-sm text-muted-foreground hover:text-foreground">Add-ons</Link>
          <Link href="/"             className="text-sm text-muted-foreground hover:text-foreground">← View site</Link>
        </div>
        <form method="POST" action="/api/admin/logout">
          <button
            type="submit"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Sign out
          </button>
        </form>
      </nav>
      <div className="max-w-5xl mx-auto px-4 py-8">
        {children}
      </div>
    </div>
  );
}