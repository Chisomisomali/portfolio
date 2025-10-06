import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Niwel Satelite",
  description: "User-friendly streaming platform for Live TV and VOD",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <header className="border-b border-border bg-gradient-to-r from-purple-700 to-yellow-400 text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="font-bold tracking-wide">
              Niwel Satelite
            </Link>
            <nav className="flex gap-4">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/admin/login" className="hover:underline">Admin</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        <footer className="border-t border-border py-6 text-center text-sm opacity-80">
          © {new Date().getFullYear()} Niwel Satelite
        </footer>
      </body>
    </html>
  );
}
