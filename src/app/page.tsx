import Link from "next/link"

export default function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Next.js + Prisma + Better Auth</h1>
      <p className="max-w-prose text-gray-600">
        A full-stack starter: sign up, sign in, and a protected dashboard that saves notes to PostgreSQL with server
        actions. Replace the notes example with your own project.
      </p>
      <Link href="/sign-up" className="inline-block rounded-lg bg-gray-900 px-4 py-2 font-semibold text-white">
        Get started
      </Link>
    </section>
  )
}
