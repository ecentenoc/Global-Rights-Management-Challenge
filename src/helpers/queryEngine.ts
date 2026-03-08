import type { TrackLicense, PlatformRequirementsMap, ActiveLicenseRecord } from "../models/types"

export const isLicenseActiveOnDate = ({ startDate, endDate }: TrackLicense, queryDate: string): boolean => {
  return queryDate >= startDate && (!endDate || queryDate <= endDate)
}

export const findValidLicenses = ({
  trackLicenses,
  platformRequirements,
  targetPlatform,
  queryDate,
}: {
  trackLicenses: TrackLicense[]
  platformRequirements: PlatformRequirementsMap
  targetPlatform: string
  queryDate: string
}): ActiveLicenseRecord[] => {
  
  const requiredFormat = platformRequirements[targetPlatform]
  if (!requiredFormat) return []

  return trackLicenses
    .filter(license => isLicenseActiveOnDate(license, queryDate) && license.allowedFormats.includes(requiredFormat))
    .map(license => ({
      artist: license.artist,
      title: license.title,
      format: requiredFormat,
      startDate: license.startDate,
      endDate: license.endDate || undefined 
    }))
    .sort((a, b) => 
      a.artist.localeCompare(b.artist) || 
      a.title.localeCompare(b.title)
    )
}