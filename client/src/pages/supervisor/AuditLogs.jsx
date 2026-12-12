import { useEffect, useState } from 'react'
import { ShieldCheck, ShieldX } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout.jsx'
import DataTable from '../../components/common/DataTable.jsx'
import Button from '../../components/common/Button.jsx'
import ErrorState from '../../components/common/ErrorState.jsx'
import SkeletonLoader from '../../components/common/SkeletonLoader.jsx'
import { supervisorService } from '../../services/supervisorService.js'
import { useToast } from '../../context/ToastContext.jsx'

export default function AuditLogs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [integrity, setIntegrity] = useState(null)
  const [verifying, setVerifying] = useState(false)
  const { showToast } = useToast()

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await supervisorService.getAudit()
      setLogs(data?.logs || data || [])
    } catch (e) {
      setError(e?.normalizedMessage || 'Failed to load audit logs.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const verify = async () => {
    setVerifying(true)
    try {
      const result = await supervisorService.verifyAudit()
      const isIntact = Boolean(result?.intact ?? result?.valid ?? false)
      setIntegrity(isIntact)
      showToast(isIntact ? 'Audit hash chain is intact.' : 'Audit integrity verification failed.', isIntact ? 'success' : 'error')
    } catch (e) {
      showToast(e?.normalizedMessage || 'Failed to verify audit integrity.', 'error')
    } finally {
      setVerifying(false)
    }
  }

  return (
    <DashboardLayout title="Audit Logs" breadcrumb="Dashboard / Supervisor / Audit">
      <section className="rounded-xl border border-borderColor bg-card/85 p-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-textPrimary">Audit Log Ledger</h2>
          <Button onClick={verify} disabled={verifying}>
            {verifying ? 'Verifying...' : 'Verify Audit Integrity'}
          </Button>
        </div>

        {integrity === true ? (
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
            <ShieldCheck size={16} /> Integrity verified successfully.
          </div>
        ) : null}

        {integrity === false ? (
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
            <ShieldX size={16} /> Integrity verification failed. Investigate audit chain.
          </div>
        ) : null}

        {loading ? (
          <SkeletonLoader className="h-64" />
        ) : error ? (
          <ErrorState description={error} onRetry={load} />
        ) : (
          <DataTable
            columns={[
              { key: 'user', label: 'User' },
              { key: 'role', label: 'Role' },
              { key: 'action', label: 'Action' },
              { key: 'resource', label: 'Resource' },
              { key: 'timestamp', label: 'Timestamp' },
              { key: 'integrityStatus', label: 'Integrity Status' },
            ]}
            rows={logs}
            rowKey="id"
          />
        )}
      </section>
    </DashboardLayout>
  )
}
