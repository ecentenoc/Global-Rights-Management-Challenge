import React from "react"

type UploadPortalProps = {
  setRawTrackData: (text: string) => void
  setRawPlatformData: (text: string) => void
  disabled: boolean
  onIngest: () => void
  ingestionSuccess: string
  error: string | undefined
}

const UploadField = ({ label, onFileSelect }: { label: string; onFileSelect: (text: string) => void }) => {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const text = await file.text()
      onFileSelect(text)
    }
  }

  return (
    <div className="upload-zone p-4 mb-4 text-center">
      <label className="form-label fw-semibold text-secondary mb-2 d-block">{label}</label>
      <input type="file" className="form-control w-75 mx-auto" accept=".txt" onChange={handleFileChange} />
    </div>
  )
}

const UploadPortal = ({
  setRawTrackData,
  setRawPlatformData,
  disabled,
  onIngest,
  ingestionSuccess,
  error
}: UploadPortalProps) => {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body p-4">
        <h4 className="card-title mb-4 fw-bold text-dark">Data Ingestion</h4>
        
        <UploadField label="🎵 Music Contract Data" onFileSelect={setRawTrackData} />
        <UploadField label="🤝 Distribution Partner Contract Data" onFileSelect={setRawPlatformData} />

        <div className="d-grid gap-2 d-md-flex justify-content-md-end mt-4">
          <button type="button" className="btn btn-primary px-5 py-2 fw-bold" disabled={disabled} onClick={onIngest}>
            Ingest Data
          </button>
        </div>

        {ingestionSuccess && <div className="alert alert-success mt-4 mb-0 fw-medium">✨ {ingestionSuccess}</div>}
        {error && <div className="alert alert-danger mt-4 mb-0 fw-medium" role="alert">⚠️ {error}</div>}
      </div>
    </div>
  )
}

export default UploadPortal