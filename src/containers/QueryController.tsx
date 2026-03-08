import useDistributionStore from "../distributionStore"
import LicenseDataGrid from "../components/LicenseDataGrid.Component"

const QueryController = () => {
  const { 
    targetPlatform, 
    queryDate, 
    setTargetPlatform, 
    setQueryDate, 
    executeSearch, 
    activeLicenses, 
    queryError, 
    resetState 
  } = useDistributionStore()
  
  const isSearchDisabled = !targetPlatform.trim() || !queryDate

  return (
    <LicenseDataGrid 
      targetPlatform={targetPlatform} 
      queryDate={queryDate} 
      setTargetPlatform={setTargetPlatform} 
      setQueryDate={setQueryDate} 
      executeSearch={executeSearch} 
      isSearchDisabled={isSearchDisabled} 
      resetState={resetState} 
      queryError={queryError} 
      activeLicenses={activeLicenses} 
    />
  )
}

export default QueryController