import { prisma } from "@/lib/prisma"
import { requireUser } from "@/lib/session"
import { deleteNote } from "./actions"
import NoteForm from "./NoteForm"

// A server component: it runs on the server, so it can read the database directly
export default async function DashboardPage() {
  const user = await requireUser()
  const notes = await prisma.note.findMany({ where: { authorId: user.id }, orderBy: { createdAt: "desc" } })

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Hi, {user.name}</h1>
        <p className="text-gray-600">This page is only visible when you&apos;re signed in.</p>
      </div>

      <NoteForm />

      <ul className="space-y-3">
        {notes.length === 0 && <li className="text-gray-500">No notes yet.</li>}
        {notes.map((note) => (
          <li key={note.id} className="flex items-start justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4">
            <div>
              <h2 className="font-semibold">{note.title}</h2>
              {note.body && <p className="text-gray-600">{note.body}</p>}
            </div>
            <form action={deleteNote}>
              <input type="hidden" name="id" value={note.id} />
              <button className="text-sm text-red-600 hover:underline">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  )
}
