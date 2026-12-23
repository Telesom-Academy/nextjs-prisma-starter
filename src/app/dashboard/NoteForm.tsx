"use client"

import { useActionState } from "react"
import { createNote } from "./actions"

export default function NoteForm() {
  const [state, formAction, pending] = useActionState(createNote, undefined)

  return (
    <form action={formAction} className="space-y-3 rounded-xl border border-gray-200 bg-white p-4">
      <div className="space-y-1">
        <label htmlFor="title" className="block text-sm font-medium">Title</label>
        <input id="title" name="title" required className="w-full rounded-lg border border-gray-300 px-3 py-2" />
      </div>
      <div className="space-y-1">
        <label htmlFor="body" className="block text-sm font-medium">Note</label>
        <textarea id="body" name="body" rows={3} className="w-full rounded-lg border border-gray-300 px-3 py-2" />
      </div>
      {state?.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
      <button disabled={pending} className="rounded-lg bg-gray-900 px-4 py-2 font-semibold text-white disabled:opacity-50">
        {pending ? "Saving…" : "Add note"}
      </button>
    </form>
  )
}
