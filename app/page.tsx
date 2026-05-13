"use client"

import { useState } from "react"

export default function Home() {
  const [jobTitle, setJobTitle] = useState("")
  const [submittedRole, setSubmittedRole] = useState("")
  const [questions, setQuestions] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function generateQuestions() {
    try {
      setLoading(true)
      setError("")
      setQuestions("")

      const response = await fetch("/api/generate-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jobTitle }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate questions")
      }

      setSubmittedRole(jobTitle)
      setQuestions(data.questions)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function resetApp() {
    setJobTitle("")
    setSubmittedRole("")
    setQuestions("")
    setError("")
  }

  if (questions) {
    return (
      <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-6">
        <div className="w-full max-w-2xl space-y-6">
          <button
            onClick={resetApp}
            className="text-sm text-zinc-400 hover:text-white"
          >
            ← Generate for another role
          </button>

          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-zinc-500">
              Interview questions for
            </p>

            <h1 className="text-4xl font-bold">
              {submittedRole}
            </h1>
          </div>

          <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 whitespace-pre-wrap leading-7">
            {questions}
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-2xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">RoleProbe</h1>

          <p className="text-zinc-400">
            Generate AI-powered interview questions for any role.
          </p>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Customer Success Manager"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 outline-none"
          />

          <button
            onClick={generateQuestions}
            disabled={loading || !jobTitle.trim()}
            className="w-full rounded-lg bg-white text-black py-3 font-medium hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Questions"}
          </button>
        </div>

        {error && (
          <div className="rounded-lg border border-red-500 bg-red-500/10 p-4 text-red-300">
            {error}
          </div>
        )}
      </div>
    </main>
  )
}