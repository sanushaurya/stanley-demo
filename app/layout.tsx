import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Universal Links MVP",
  description: "Universal link and sales tracking demo"
};

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/books/new", label: "Books" },
  { href: "/links/new", label: "Links" },
  { href: "/campaigns/new", label: "Campaigns" },
  { href: "/integrations", label: "Integrations" }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        <div className="min-h-screen flex">
          <aside className="w-60 border-r border-slate-200 bg-white">
            <div className="px-4 py-6">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Universal Links
              </div>
              <div className="mt-1 text-sm text-slate-700">
                Best-effort attribution, no drama.
              </div>
            </div>
            <nav className="space-y-1 px-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="flex-1 p-8">
            <div className="mx-auto max-w-5xl">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}


