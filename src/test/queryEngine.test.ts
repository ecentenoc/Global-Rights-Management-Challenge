import { describe, it, expect } from "vitest"
import { findValidLicenses } from "../helpers/queryEngine"
import type { TrackLicense, PlatformRequirementsMap } from "../models/types"

describe("findValidLicenses", () => {
  const mockTrackLicenses: TrackLicense[] = [
    { artist: "Monkey Claw", title: "Motor Mouth", allowedFormats: ["digital download", "streaming"], startDate: "2011-03-01", endDate: "" },
    { artist: "Tinie Tempah", title: "Frisky", allowedFormats: ["digital download", "streaming"], startDate: "2012-02-01", endDate: "" },
    { artist: "Future Guy", title: "Time Travel", allowedFormats: ["digital download"], startDate: "2050-01-01", endDate: "" },
    { artist: "Expired Band", title: "Old Song", allowedFormats: ["streaming"], startDate: "2010-01-01", endDate: "2011-01-01" }
  ]
  const mockPlatformRequirements: PlatformRequirementsMap = {
    "ITunes": "digital download",
    "YouTube": "streaming"
  }

  it("finds active licenses matching the platform's format and query date", () => {
    const results = findValidLicenses({
      trackLicenses: mockTrackLicenses,
      platformRequirements: mockPlatformRequirements,
      targetPlatform: "YouTube",
      queryDate: "2012-12-27"
    })
    
    // YouTube uses 'streaming'. Motor Mouth and Frisky have streaming and are active.
    expect(results.length).toBe(2)
    expect(results[0].title).toBe("Motor Mouth")
    expect(results[1].title).toBe("Frisky")
  })

  it("filters out licenses that have not started yet", () => {
    const results = findValidLicenses({
      trackLicenses: mockTrackLicenses,
      platformRequirements: mockPlatformRequirements,
      targetPlatform: "ITunes",
      queryDate: "2020-01-01" 
    })
    
    // "Time Travel" doesn't start until 2050
    const foundFutureSong = results.some(r => r.title === "Time Travel")
    expect(foundFutureSong).toBe(false)
  })

  it("filters out licenses that have already ended", () => {
    const results = findValidLicenses({
      trackLicenses: mockTrackLicenses,
      platformRequirements: mockPlatformRequirements,
      targetPlatform: "YouTube",
      queryDate: "2012-01-01"
    })
    
    // "Old Song" ended in 2011
    const foundExpiredSong = results.some(r => r.title === "Old Song")
    expect(foundExpiredSong).toBe(false)
  })

  it("returns an empty array if the platform does not exist", () => {
    const results = findValidLicenses({
      trackLicenses: mockTrackLicenses,
      platformRequirements: mockPlatformRequirements,
      targetPlatform: "FakePlatform",
      queryDate: "2012-01-01"
    })
    
    expect(results.length).toBe(0)
  })
})