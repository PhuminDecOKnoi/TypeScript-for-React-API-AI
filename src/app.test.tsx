import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { App } from "./app"

it("updates the mock summary when topic changes", () => {
  render(<App />)
  fireEvent.change(screen.getByLabelText("Topic"), {
    target: { value: "API validation" },
  })
  expect(
    screen.getByText("Summary (professional): API validation"),
  ).toBeInTheDocument()
})

it("loads and displays a validated user through the dashboard", async () => {
  const { vi } = await import("vitest")
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValue(
        new Response(
          JSON.stringify({ id: 1, name: "Ada", email: "ada@example.com" }),
        ),
      ),
  )
  try {
    render(<App />)
    fireEvent.click(screen.getByRole("button", { name: "Load sample user" }))
    expect(await screen.findByText("Ada (ada@example.com)")).toBeInTheDocument()
  } finally {
    vi.unstubAllGlobals()
  }
})
