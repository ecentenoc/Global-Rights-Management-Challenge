import { describe, it, expect } from "vitest"
import { ingestTrackData, ingestPlatformData } from "../helpers/ingestionEngine"

describe("ingestPlatformData", () => {
  it("successfully parses valid platform data", () => {
    const validData = `Partner | Usage
      ITunes | digital download
      YouTube | streaming`
    
    const result = ingestPlatformData(validData)
    expect(result["ITunes"]).toBe("digital download")
    expect(result["YouTube"]).toBe("streaming")
  })

  it("throws an error if the platform data file is empty", () => {
    const emptyData = `Partner | Usage\n`
    expect(() => ingestPlatformData(emptyData)).toThrow(/empty or missing data/)
  })

  it("throws an error for invalid delivery formats", () => {
    const invalidData = `Partner | Usage
      ITunes | digital download
      FakeApp | hologram`
    expect(() => ingestPlatformData(invalidData)).toThrow(/Invalid row format or delivery format/)
  })
})

describe("ingestTrackData", () => {
  it("successfully parses valid track licenses", () => {
    const validData = `Artist | Title | Usages | StartDate | EndDate
      Monkey Claw | Motor Mouth | digital download, streaming | 2011-03-01 |
      Tinie Tempah | Frisky | digital download, streaming | 2012-02-01 |`
    
    const result = ingestTrackData(validData)
    expect(result.length).toBe(2)
    expect(result[0].artist).toBe("Monkey Claw")
    expect(result[0].allowedFormats).toContain("streaming")
    expect(result[0].endDate).toBeUndefined()
  })

  it("throws an error if the track data file is empty", () => {
    const emptyData = `Artist | Title | Usages | StartDate | EndDate\n`
    expect(() => ingestTrackData(emptyData)).toThrow(/empty or missing data/)
  })

  it("throws an error for invalid date formats or column counts", () => {
    const invalidData = `Artist | Title | Usages | StartDate | EndDate
      Bad Band | Bad Song | streaming | 03-01-2011 |`
    expect(() => ingestTrackData(invalidData)).toThrow(/Invalid data format/)
  })
})