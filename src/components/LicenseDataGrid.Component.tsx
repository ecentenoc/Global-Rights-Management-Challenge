import type { ActiveLicenseRecord } from "../models/types"

type LicenseDataGridProps = {
  targetPlatform: string
  setTargetPlatform: (value: string) => void
  queryDate: string
  setQueryDate: (value: string) => void
  executeSearch: () => void
  resetState: () => void
  isSearchDisabled: boolean
  activeLicenses: ActiveLicenseRecord[]
  queryError: string | undefined
}

const SearchForm = ({ targetPlatform, setTargetPlatform, queryDate, setQueryDate, executeSearch, resetState, isSearchDisabled, queryError }: Omit<LicenseDataGridProps, "activeLicenses">) => (
  <div className="card shadow-sm p-4 mb-4 border-0">
    <div className="d-flex align-items-center mb-4">
      <span className="fs-1 me-3">🔍</span>
      <div>
        <h4 className="card-title mb-1 fw-bold text-dark">License Query</h4>
        <p className="text-muted mb-0">Cross-reference platform requirements against active track licenses.</p>
      </div>
    </div>
    
    <div className="row g-4 p-4 rounded-3 align-items-end" style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
      <div className="col-md-5">
        <label className="form-label fw-semibold text-secondary mb-2">🤝 Target Platform</label>
        <input type="text" className="form-control form-control-lg shadow-sm border-2" placeholder="e.g. YouTube, ITunes" value={targetPlatform} onChange={e => setTargetPlatform(e.target.value)} />
      </div>
      
      <div className="col-md-4">
        <label className="form-label fw-semibold text-secondary mb-2">📅 Query Date</label>
        <input type="date" className="form-control form-control-lg shadow-sm border-2" value={queryDate} onChange={e => setQueryDate(e.target.value)} />
      </div>
      
      <div className="col-md-3 d-flex gap-2 mt-4 mt-md-0">
        <button className="btn btn-primary btn-lg flex-grow-1 fw-bold shadow-sm" onClick={executeSearch} disabled={isSearchDisabled}>Search</button>
        <button className="btn btn-light btn-lg border text-secondary fw-bold shadow-sm" onClick={resetState}>Reset</button>
      </div>
    </div>
    
    {queryError && (
      <div className="mt-4 alert alert-danger d-flex align-items-center fw-medium border-0 shadow-sm" role="alert">
        <span className="me-2 fs-5">⚠️</span> {queryError}
      </div>
    )}
  </div>
)

const ResultsTable = ({ licenses }: { licenses: ActiveLicenseRecord[] }) => (
  <div className="card shadow-sm border-0">
    <div className="card-body p-4">
      <h5 className="card-title mb-4 fw-bold">Active Licenses ({licenses?.length || 0})</h5>
      
      {licenses?.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="text-secondary border-0">Artist</th>
                <th className="text-secondary border-0">Title</th>
                <th className="text-secondary border-0">Format</th>
                <th className="text-secondary border-0">Start Date</th>
                <th className="text-secondary border-0">End Date</th>
              </tr>
            </thead>
            <tbody>
              {licenses.map((row, index) => (
                <tr key={`${row.artist}-${row.title}-${index}`}>
                  <td className="fw-medium">{row.artist}</td>
                  <td>{row.title}</td>
                  <td><span className="badge rounded-pill bg-light text-dark border border-secondary">{row.format}</span></td>
                  <td>{row.startDate}</td>
                  <td className="text-muted">{row.endDate ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center text-muted py-5">
          <div className="display-1 mb-3">🗂️</div>
          <h5>No licenses to display</h5>
          <p>Run a query above to cross-reference active distribution rights.</p>
        </div>
      )}
    </div>
  </div>
)

const LicenseDataGrid = (props: LicenseDataGridProps) => {
  return (
    <>
      <SearchForm {...props} />
      <ResultsTable licenses={props.activeLicenses} />
    </>
  )
}

export default LicenseDataGrid