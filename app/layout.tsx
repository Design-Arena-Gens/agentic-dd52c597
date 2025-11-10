import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "Transportation Management System",
  description: "AI-powered logistics platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen text-slate-900">
        <Providers>
          <div className="mx-auto max-w-7xl px-4 py-8">
            <header className="mb-8 flex items-center justify-between">
              <h1 className="text-2xl font-semibold">Transportation Management System</h1>
              <nav className="space-x-4 text-sm">
                <a className="hover:underline" href="/">Dashboard</a>
                <a className="hover:underline" href="/orders">Orders</a>
                <a className="hover:underline" href="/shipments">Shipments</a>
                <a className="hover:underline" href="/carriers">Carriers</a>
                <a className="hover:underline" href="/inventory">Inventory</a>
              </nav>
            </header>
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
