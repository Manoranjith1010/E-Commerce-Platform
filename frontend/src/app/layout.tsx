import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const headingFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading" });
const bodyFont = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "E-Commerce Platform",
  description: "A modern full-stack e-commerce starter built with Next.js and Express.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
          <header className="glass animate-rise sticky top-4 z-20 rounded-3xl px-5 py-4 shadow-glow">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <Link href="/" className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight">
                Northwind Storefront
              </Link>
              <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-600">
                <Link className="rounded-full px-3 py-2 transition hover:bg-slate-900 hover:text-white" href="/products">
                  Products
                </Link>
                <Link className="rounded-full px-3 py-2 transition hover:bg-slate-900 hover:text-white" href="/login">
                  Login
                </Link>
                <Link className="rounded-full bg-slate-900 px-3 py-2 text-white transition hover:bg-slate-700" href="/register">
                  Create account
                </Link>
              </nav>
            </div>
          </header>
          <main className="flex-1 py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}