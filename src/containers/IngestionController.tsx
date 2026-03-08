import useDistributionStore from "../distributionStore"
import UploadPortal from "../components/UploadPortal.Component"

const IngestionController = () => {
  const { 
    rawTrackData, 
    rawPlatformData, 
    setRawTrackData, 
    setRawPlatformData, 
    ingestData, 
    ingestionSuccess, 
    ingestionError 
  } = useDistributionStore()

  const isButtonDisabled = !rawTrackData || !rawPlatformData

  return (
    <UploadPortal 
      setRawTrackData={setRawTrackData}
      setRawPlatformData={setRawPlatformData}
      disabled={isButtonDisabled}
      onIngest={ingestData}
      ingestionSuccess={ingestionSuccess}
      error={ingestionError}
    />
  )
}

export default IngestionController