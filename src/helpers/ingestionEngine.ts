import type { TrackLicense, PlatformRequirementsMap, DeliveryFormat } from "../models/types"

const isValidFormat = (u: string): u is DeliveryFormat => u === "streaming" || u === "digital download"
const isIsoDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s)

const getValidLines = (text: string) => text.split(/\r?\n/).map(l => l.trim()).filter(Boolean)

export const ingestPlatformData = (text: string): PlatformRequirementsMap => {
  const lines = getValidLines(text)
  if (lines.length <= 1) throw new Error("Platform data file is empty or missing data")

  const map: PlatformRequirementsMap = {}
  const errors: string[] = []

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i]
    const [platform, formatRaw] = line.split("|").map(p => p.trim())

    if (platform && formatRaw && isValidFormat(formatRaw)) {
      map[platform] = formatRaw
    } else {
      errors.push(`Line ${i + 1}: Invalid row format or delivery format: ${line}`)
    }
  }

  if (errors.length) throw new Error(errors.join("\n"))
  return map
}

export const ingestTrackData = (text: string): TrackLicense[] => {
  const lines = getValidLines(text)
  if (lines.length <= 1) throw new Error("Track license file is empty or missing data")

  const out: TrackLicense[] = []
  const errors: string[] = []

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i]
    const parts = line.split("|").map(p => p.trim())

    if (parts.length !== 5) {
      errors.push(`Line ${i + 1}: Expected 5 columns, got ${parts.length}`)
      continue 
    }

    const [artist, title, formatsRaw, startDate, endDate] = parts
    const validFormats = formatsRaw.split(",").map(u => u.trim()).filter(isValidFormat)

    if (artist && title && isIsoDate(startDate) && validFormats.length > 0) {
      out.push({
        artist,
        title,
        allowedFormats: validFormats,
        startDate,
        endDate: (endDate && isIsoDate(endDate)) ? endDate : undefined
      })
    } else {
      errors.push(`Line ${i + 1}: Invalid data format: ${line}`)
    }
  }

  if (errors.length) throw new Error(errors.join("\n"))
  return out
}