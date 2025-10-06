import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Niwel Satelite",
  description: "User-friendly live TV and VOD streaming platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-gradient-to-br from-yellow-100 via-white to-purple-100 text-neutral-900">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <header className="mb-8 flex items-center justify-between">
            <h1 className="text-2xl font-extrabold tracking-tight">
              <span className="text-yellow-600">Niwel</span>{" "}
              <span className="text-purple-700">Satelite</span>
            </h1>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
