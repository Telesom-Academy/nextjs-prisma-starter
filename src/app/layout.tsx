import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import NavAuth from "@/components/NavAuth"
import "./globals.css"

export const metadata: Metadata = {
  title: "Next.js + Prisma starter",
  description: "Next.js, TypeScript, Tailwind, Prisma and Better Auth",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-gray-50 text-gray-900 antialiased">
        <header className="border-b border-gray-200 bg-white">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4" aria-label="Main">
            <Link href="/" className="text-lg font-bold">Starter</Link>
            <div className="flex items-center gap-4 text-sm">
              {/* Parts that read the session or the database go inside <Suspense>,
                  so the rest of the page can be sent right away */}
              <Suspense fallback={null}>
                <NavAuth />
              </Suspense>
            </div>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
          <Suspense fallback={<p className="text-gray-500">Loading…</p>}>{children}</Suspense>
        </main>
      </body>
    </html>
  )
}
