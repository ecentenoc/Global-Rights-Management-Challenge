import { describe, it, expect } from "vitest"
import { ingestTrackData, ingestPlatformData } from "../helpers/ingestionEngine"
import { findValidLicenses } from "../helpers/queryEngine"

describe("Recklass Rekkids PDF Scenarios - Full Data Suite", () => {
  const rawTrackData = `Artist|Title|Usages|StartDate|EndDate
    Tinie Tempah|Frisky (Live from SoHo)|digital download, streaming|2012-02-01|
    Tinie Tempah|Miami 2 Ibiza|digital download|2012-02-01|
    Tinie Tempah|Till I'm Gone|digital download|2012-08-01|
    Monkey Claw|Black Mountain|digital download|2012-02-01|
    Monkey Claw|Iron Horse|digital download, streaming|2012-06-01|
    Monkey Claw|Motor Mouth|digital download, streaming|2011-03-01|
    Monkey Claw|Christmas Special|streaming|2012-12-25|2012-12-31`
    
  const rawPlatformData = `Partner | Usage
    ITunes | digital download
    YouTube | streaming`

  const trackLicenses = ingestTrackData(rawTrackData)
  const platformRequirements = ingestPlatformData(rawPlatformData)

  it("Scenario 1: ITunes (digital download) on 2012-03-01", () => {
    const results = findValidLicenses({
      trackLicenses,
      platformRequirements,
      targetPlatform: "ITunes", 
      queryDate: "2012-03-01"
    })

    console.log("\n=======================================================")
    console.log("📝 SCENARIO 1: ITunes | 2012-03-01")
    console.table(results)
    console.log("=======================================================\n")

    // Expected: Black Mountain, Frisky, Miami 2 Ibiza, Motor Mouth (Till I'm Gone & Iron Horse start later)
    expect(results.length).toBe(4)
    expect(results.map(r => r.title)).toContain("Black Mountain")
    expect(results.map(r => r.title)).toContain("Frisky (Live from SoHo)")
    expect(results.map(r => r.title)).toContain("Miami 2 Ibiza")
    expect(results.map(r => r.title)).toContain("Motor Mouth")
    expect(results.every(r => r.format === "digital download")).toBe(true)
  })

  it("Scenario 2: YouTube (streaming) on 2012-12-27", () => {
    const results = findValidLicenses({
      trackLicenses,
      platformRequirements,
      targetPlatform: "YouTube",
      queryDate: "2012-12-27"
    })

    console.log("\n=======================================================")
    console.log("📝 SCENARIO 2: YouTube | 2012-12-27")
    console.table(results)
    console.log("=======================================================\n")

    // Expected: Frisky (streaming), Iron Horse (streaming), Motor Mouth (streaming), Christmas Special (streaming)
    expect(results.length).toBe(4)
    expect(results.some(r => r.title === "Christmas Special")).toBe(true)
    expect(results.every(r => r.format === "streaming")).toBe(true)
  })

  it("Scenario 3: YouTube (streaming) on 2012-04-01", () => {
    const results = findValidLicenses({
      trackLicenses,
      platformRequirements,
      targetPlatform: "YouTube",
      queryDate: "2012-04-01"
    })

    console.log("\n=======================================================")
    console.log("📝 SCENARIO 3: YouTube | 2012-04-01")
    console.table(results)
    console.log("=======================================================\n")

    // On April 1st, Motor Mouth (started 2011) and Frisky (started Feb 2012) are active for streaming.
    expect(results.length).toBe(2)
    const titles = results.map(r => r.title)
    expect(titles).toContain("Motor Mouth")
    expect(titles).toContain("Frisky (Live from SoHo)")
  })
})