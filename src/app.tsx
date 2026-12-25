import { useMemo, useState } from "react"
import { fetchUser, type ApiUser } from "./services/api-client"
import { UserCard } from "./components/user-card"
import { createAiSummary } from "./workflows/ai-workflow"

const VERSION_STACK = [
  "TypeScript 7.1.2",
  "React 19.3.1",
  "Vite 8.4.6",
  "Zod 4.6.7",
] as const

type ApiState =
  | { status: "idle" | "loading" }
  | { status: "success"; user: ApiUser }
  | { status: "error"; message: string }

export function App() {
  // เก็บสถานะ API แบบ union เพื่อป้องกัน loading และ error พร้อมกัน
  const [apiState, setApiState] = useState<ApiState>({ status: "idle" })
  async function loadUser() {
    setApiState({ status: "loading" })
    try {
      setApiState({ status: "success", user: await fetchUser(1) })
    } catch (error: unknown) {
      setApiState({
        status: "error",
        message: error instanceof Error ? error.message : "Unexpected error",
      })
    }
  }
  const [topic, setTopic] = useState("TypeScript with React")

  const summary = useMemo(
    () => createAiSummary({ topic, tone: "professional" }),
    [topic],
  )

  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">GitHub-ready learning workspace</p>
        <h1>TypeScript for React, API, and AI</h1>
        <p>
          A modern example project using strict TypeScript, typed React props,
          runtime validation, and structured AI workflow models.
        </p>
      </section>

      <section className="panel">
        <h2>Current stack</h2>
        <ul>
          {VERSION_STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Typed React component</h2>
        <UserCard
          name="Phumin"
          role="TypeScript learner"
          skills={["React", "API", "AI workflow"]}
        />
      </section>

      <section className="panel">
        <h2>Validated API example</h2>
        <button
          type="button"
          disabled={apiState.status === "loading"}
          onClick={() => void loadUser()}
        >
          Load sample user
        </button>
        {apiState.status === "loading" && <p role="status">Loading…</p>}
        {apiState.status === "success" && (
          <p role="status">
            {apiState.user.name} ({apiState.user.email})
          </p>
        )}
        {apiState.status === "error" && <p role="alert">{apiState.message}</p>}
      </section>

      <section className="panel">
        <h2>AI workflow model</h2>
        <label htmlFor="topic">Topic</label>
        <input
          id="topic"
          value={topic}
          onChange={(event) => setTopic(event.currentTarget.value)}
        />
        <p>{summary.summary}</p>
      </section>
    </main>
  )
}
