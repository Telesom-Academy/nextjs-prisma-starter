import "server-only"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "./auth"

// The current session in a server component, server action or route handler, or null
export async function getSession() {
  return auth.api.getSession({ headers: await headers() })
}

// Use at the top of any page or action that needs a logged-in user
export async function requireUser() {
  const session = await getSession()
  if (!session) redirect("/sign-in")
  return session.user
}
