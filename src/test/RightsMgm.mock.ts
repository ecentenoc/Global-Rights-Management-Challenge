import { vi } from "vitest"

export function rightsMgmState(overrides: Partial<any> = {}) {
  return {
    rawTrackData: "",
    partnerContractsText: "",
    uploadSuccess: "",
    error: "",
    partnerName: "",
    effectiveDate: "",
    results: [],
    errorSearch: "",
    setrawTrackData: vi.fn(),
    setPartnerContractsText: vi.fn(),
    parseFiles: vi.fn(),
    setPartnerName: vi.fn(),
    setEffectiveDate: vi.fn(),
    runSearch: vi.fn(),
    reset: vi.fn(),
    ...overrides,
  }
}