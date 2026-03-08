import { create } from "zustand"
import { ingestTrackData, ingestPlatformData } from "./helpers/ingestionEngine"
import { findValidLicenses } from "./helpers/queryEngine"
import type { TrackLicense, PlatformRequirementsMap, ActiveLicenseRecord } from "./models/types"

export interface DistributionState {
  rawTrackData: string
  rawPlatformData: string
  ingestionSuccess: string
  ingestionError: string | undefined
  trackLicenses: TrackLicense[]
  platformRequirements: PlatformRequirementsMap

  targetPlatform: string
  queryDate: string
  activeLicenses: ActiveLicenseRecord[]
  queryError: string | undefined

  setRawTrackData: (text: string) => void
  setRawPlatformData: (text: string) => void
  setTargetPlatform: (name: string) => void
  setQueryDate: (date: string) => void
  ingestData: () => void
  executeSearch: () => void
  resetState: () => void
}

const initialState = {
  rawTrackData: "",
  rawPlatformData: "",
  ingestionSuccess: "",
  ingestionError: undefined,
  trackLicenses: [],
  platformRequirements: {},
  targetPlatform: "",
  queryDate: "",
  activeLicenses: [],
  queryError: undefined,
}

const useDistributionStore = create<DistributionState>((set, get) => ({
  ...initialState,

  setRawTrackData: (text) => set({ rawTrackData: text }),
  
  setRawPlatformData: (text) => set({ rawPlatformData: text }),
  
  setTargetPlatform: (name) => set({ targetPlatform: name }),
  
  setQueryDate: (date) => set({ queryDate: date }),

  ingestData: () => {
    const { rawTrackData, rawPlatformData } = get()
    
    try {
      const trackLicenses = ingestTrackData(rawTrackData)
      const platformRequirements = ingestPlatformData(rawPlatformData)
      
      set({
        trackLicenses,
        platformRequirements,
        ingestionError: undefined,
        ingestionSuccess: "Data ingested successfully ✔",
        rawTrackData: "",
        rawPlatformData: ""
      })
      
    } catch (error: any) {
      set({
        ingestionError: error.message || "Failed to ingest data.",
        trackLicenses: [],
        platformRequirements: {},
        ingestionSuccess: ""
      })
    }
  },

  executeSearch: () => {
    const { trackLicenses, platformRequirements, targetPlatform, queryDate } = get()
    
    if (!trackLicenses.length || Object.keys(platformRequirements).length === 0) {
      set({ queryError: "Please ingest license and platform data first.", activeLicenses: [] })
      return
    }

    const activeLicenses = findValidLicenses({
      trackLicenses,
      platformRequirements,
      targetPlatform: targetPlatform.trim(),
      queryDate,
    })

    set({
      activeLicenses,
      queryError: activeLicenses.length ? undefined : "No active licenses found for this query."
    })
  },

  resetState: () => set({ ...initialState }),
}))

export default useDistributionStore