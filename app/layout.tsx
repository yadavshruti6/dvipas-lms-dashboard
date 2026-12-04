import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini LMS — Learning Dashboard",
  description:
    "A responsive learning management dashboard: browse sample courses, track lesson progress and pick up where you left off.",
};

import Link from "next/link";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-slate-50 font-sans text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-indigo-700 focus:underline focus:outline-2 focus:outline-indigo-600"
        >
          Skip to main content
        </a>
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-indigo-600"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
                L
              </span>
              <span className="text-lg font-bold tracking-tight">
                Mini LMS
                <span className="ml-2 hidden text-xs font-medium text-slate-500 sm:inline">
                  Learning Dashboard
                </span>
              </span>
            </Link>
            <nav aria-label="Main">
              <Link
                href="/"
                className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
              >
                Dashboard
              </Link>
            </nav>
          </div>
        </header>
        <main
          id="main-content"
          className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8"
        >
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-5">
          <p className="text-center text-xs text-slate-500">
            Mini Learning Management Dashboard — take-home assignment sample
            app. Courses and lessons are fictional sample content.
          </p>
        </footer>
      </body>
    </html>
  );
}
