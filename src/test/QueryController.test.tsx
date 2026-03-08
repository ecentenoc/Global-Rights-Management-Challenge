import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import QueryController from "../containers/QueryController"

const mockStore = vi.hoisted(() => ({
  targetPlatform: "",
  queryDate: "",
  setTargetPlatform: vi.fn(),
  setQueryDate: vi.fn(),
  executeSearch: vi.fn(),
  resetState: vi.fn(),
  activeLicenses: [], 
  queryError: undefined as string | undefined
}))

vi.mock("../distributionStore", () => ({
  default: () => mockStore
}))

describe("QueryController", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockStore.targetPlatform = ""
    mockStore.queryDate = ""
    mockStore.activeLicenses = []
    mockStore.queryError = undefined
  })

  it("enables Search and calls executeSearch when valid inputs are provided", () => {
    mockStore.targetPlatform = "YouTube"
    mockStore.queryDate = "2026-03-07"
    render(<QueryController />)
    const button = screen.getByRole("button", { name: /search/i })
    expect(button).not.toBeDisabled()
    fireEvent.click(button)
    expect(mockStore.executeSearch).toHaveBeenCalledTimes(1)
  })

  it("disables Search when target platform is empty", () => {
    mockStore.targetPlatform = ""
    mockStore.queryDate = "2026-03-07"
    render(<QueryController />)
    const button = screen.getByRole("button", { name: /search/i })
    expect(button).toBeDisabled()
  })

  it("renders queryError alert when an error message exists", () => {
    mockStore.targetPlatform = "YouTube"
    mockStore.queryDate = "2026-03-07"
    mockStore.queryError = "No active licenses found for this query."
    render(<QueryController />)
    const alert = screen.getByRole("alert")
    expect(alert).toHaveTextContent(/no active licenses found/i)
  })
})