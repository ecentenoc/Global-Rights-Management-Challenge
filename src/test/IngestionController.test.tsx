import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import IngestionController from "../containers/IngestionController"

const mockStore = vi.hoisted(() => ({
  rawTrackData: "",
  rawPlatformData: "",
  setRawTrackData: vi.fn(),
  setRawPlatformData: vi.fn(),
  ingestData: vi.fn(),
  ingestionSuccess: "",
  ingestionError: undefined as string | undefined
}))

vi.mock("../distributionStore", () => ({
  default: () => mockStore
}))

describe("IngestionController", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockStore.rawTrackData = ""
    mockStore.rawPlatformData = ""
    mockStore.ingestionSuccess = ""
    mockStore.ingestionError = undefined
  })

  it("enables the ingest button and calls ingestData when clicked", () => {
    mockStore.rawTrackData = "fake track data"
    mockStore.rawPlatformData = "fake platform data"
    render(<IngestionController />)
    const button = screen.getByRole("button", { name: /ingest data/i })
    expect(button).not.toBeDisabled()
    fireEvent.click(button)
    expect(mockStore.ingestData).toHaveBeenCalledTimes(1)
  })

  it("disables the ingest button when one or both files are missing", () => {
    mockStore.rawTrackData = "fake track data"
    mockStore.rawPlatformData = "" 
    render(<IngestionController />)
    const button = screen.getByRole("button", { name: /ingest data/i })
    expect(button).toBeDisabled()
  })
})