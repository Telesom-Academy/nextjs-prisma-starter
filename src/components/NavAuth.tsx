import Link from "next/link"
import { getSession } from "@/lib/session"
import SignOutButton from "./SignOutButton"

// Reads the session, so it renders per request (wrapped in <Suspense> in the layout)
export default async function NavAuth() {
  const session = await getSession()

  if (session) {
    return (
      <>
        <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
        <SignOutButton />
      </>
    )
  }
  return (
    <>
      <Link href="/sign-in" className="text-gray-600 hover:text-gray-900">Sign in</Link>
      <Link href="/sign-up" className="rounded-lg bg-gray-900 px-3 py-1.5 font-medium text-white">Sign up</Link>
    </>
  )
}
