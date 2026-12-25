import { afterEach, describe, expect, it, vi } from "vitest"
import { fetchUser } from "./api-client"

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("fetchUser", () => {
  it("validates a successful response", async () => {
    const user = { id: 1, name: "Ada", email: "ada@example.com" }
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify(user))),
    )
    await expect(fetchUser(1)).resolves.toEqual(user)
  })
  it("rejects HTTP errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("", { status: 404 })),
    )
    await expect(fetchUser(1)).rejects.toThrow("404")
  })
  it("rejects invalid payloads", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "bad" }))),
    )
    await expect(fetchUser(1)).rejects.toThrow()
  })
})
