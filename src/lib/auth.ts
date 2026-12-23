import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { nextCookies } from "better-auth/next-js"
import { prisma } from "./prisma"

// Server-side auth config. Reads BETTER_AUTH_SECRET and BETTER_AUTH_URL from .env.
export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  user: {
    additionalFields: {
      // input: false means users can't set their own role when they sign up
      role: { type: "string", defaultValue: "user", input: false },
    },
  },
  // Lets server actions set the session cookie. Keep it last in the list.
  plugins: [nextCookies()],
})

export type Session = typeof auth.$Infer.Session
