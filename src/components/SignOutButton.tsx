"use client"

import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"

export default function SignOutButton() {
  const router = useRouter()
  return (
    <button
      onClick={async () => {
        await authClient.signOut()
        router.push("/")
        router.refresh()
      }}
      className="text-sm text-gray-600 hover:text-gray-900"
    >
      Sign out
    </button>
  )
}
