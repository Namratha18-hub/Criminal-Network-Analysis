import { useState } from 'react'
import Input from '../../components/common/Input.jsx'
import Select from '../../components/common/Select.jsx'
import Button from '../../components/common/Button.jsx'
import { allocatorService } from '../../services/allocatorService.js'

export default function FIRUpload({ onUploaded, showToast }) {
  const [form, setForm] = useState({ firNumber: '', title: '', description: '', location: '', priority: 'MEDIUM' })
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)

  const onFileSelect = (event) => {
    const selected = event.target.files?.[0]
    if (!selected) return

    const allowed = ['application/pdf', 'text/plain']
    if (!allowed.includes(selected.type)) {
      showToast('Only PDF and TXT files are allowed.', 'error')
      return
    }

    if (selected.size > 5 * 1024 * 1024) {
      showToast('File must be 5 MB or less.', 'error')
      return
    }

    setFile(selected)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!file) {
      showToast('Select a file before upload.', 'error')
      return
    }

    const payload = new FormData()
    Object.entries(form).forEach(([key, value]) => payload.append(key, value))
    payload.append('file', file)

    setUploading(true)
    setProgress(0)
    try {
      await allocatorService.uploadFir(payload, (event) => {
        if (!event.total) return
        setProgress(Math.round((event.loaded * 100) / event.total))
      })
      showToast('FIR uploaded successfully.', 'success')
      setForm({ firNumber: '', title: '', description: '', location: '', priority: 'MEDIUM' })
      setFile(null)
      setProgress(0)
      if (onUploaded) onUploaded()
    } catch (error) {
      showToast(error?.normalizedMessage || 'Upload failed.', 'error')
    } finally {
      setUploading(false)
    }
  }

  return (
    <form className="space-y-4 rounded-xl border border-borderColor bg-card/85 p-4" onSubmit={onSubmit}>
      <h3 className="text-lg font-semibold text-textPrimary">FIR Upload</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <Input id="firNumber" label="FIR Number" value={form.firNumber} onChange={(e) => setForm((p) => ({ ...p, firNumber: e.target.value }))} />
        <Input id="title" label="Title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
      </div>
      <Input id="description" label="Description" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
      <div className="grid gap-3 md:grid-cols-2">
        <Input id="location" label="Location" value={form.location} onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))} />
        <Select
          id="priority"
          label="Priority"
          value={form.priority}
          onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
          options={[
            { value: 'LOW', label: 'Low' },
            { value: 'MEDIUM', label: 'Medium' },
            { value: 'HIGH', label: 'High' },
            { value: 'CRITICAL', label: 'Critical' },
          ]}
        />
      </div>

      <label className="block rounded-lg border border-borderColor bg-slate-900/50 px-3 py-2 text-sm text-textSecondary">
        <span className="block mb-2">Upload File (PDF/TXT, max 5 MB)</span>
        <input type="file" accept=".pdf,.txt,application/pdf,text/plain" onChange={onFileSelect} />
      </label>

      {file ? (
        <p className="text-xs text-textSecondary">
          Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)
        </p>
      ) : null}

      {uploading ? (
        <div className="h-2 w-full overflow-hidden rounded bg-slate-800">
          <div className="h-full bg-accentTeal" style={{ width: `${progress}%` }} />
        </div>
      ) : null}

      <Button type="submit" disabled={uploading}>
        {uploading ? 'Uploading...' : 'Upload FIR'}
      </Button>
    </form>
  )
}
