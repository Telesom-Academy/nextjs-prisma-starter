"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/session"

const noteSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100),
  body: z.string().trim().max(2000).default(""),
})

export type ActionState = { error?: string } | undefined

// Server actions run on the server, so they can use Prisma directly.
// Always check who is calling: anyone can send a request to an action.
export async function createNote(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser()
  const parsed = noteSchema.safeParse({ title: formData.get("title"), body: formData.get("body") ?? "" })
  if (!parsed.success) return { error: parsed.error.issues[0].message }

  await prisma.note.create({ data: { ...parsed.data, authorId: user.id } })
  revalidatePath("/dashboard")
}

export async function deleteNote(formData: FormData) {
  const user = await requireUser()
  const id = Number(formData.get("id"))
  // authorId in the where clause: users can only delete their own notes
  await prisma.note.deleteMany({ where: { id, authorId: user.id } })
  revalidatePath("/dashboard")
}
