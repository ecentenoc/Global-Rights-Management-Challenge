export type DeliveryFormat = "streaming" | "digital download"

export interface TrackLicense {
  artist: string
  title: string
  allowedFormats: DeliveryFormat[]
  startDate: string
  endDate?: string
}

export type PlatformRequirementsMap = Record<string, DeliveryFormat>

export interface ActiveLicenseRecord {
  artist: string
  title: string
  format: DeliveryFormat
  startDate: string
  endDate?: string
}