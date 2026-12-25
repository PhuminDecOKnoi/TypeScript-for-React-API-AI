import { expect, it } from "vitest"
import { createAiSummary } from "./ai-workflow"

it("returns a structured mock response without external API calls", () => {
  const result = createAiSummary({ topic: "TypeScript", tone: "concise" })
  expect(result.success).toBe(true)
  expect(result.summary).toBe("Summary (concise): TypeScript")
  expect(Number.isNaN(Date.parse(result.generatedAt))).toBe(false)
})
