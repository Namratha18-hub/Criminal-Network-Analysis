import { useEffect, useState } from 'react'
import { FolderOpenDot, UserCheck, Users, Workflow } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout.jsx'
import StatCard from '../../components/common/StatCard.jsx'
import DataTable from '../../components/common/DataTable.jsx'
import PriorityBadge from '../../components/common/PriorityBadge.jsx'
import Button from '../../components/common/Button.jsx'
import Modal from '../../components/common/Modal.jsx'
import Select from '../../components/common/Select.jsx'
import Input from '../../components/common/Input.jsx'
import SkeletonLoader from '../../components/common/SkeletonLoader.jsx'
import ErrorState from '../../components/common/ErrorState.jsx'
import FIRUpload from './FIRUpload.jsx'
import { allocatorService } from '../../services/allocatorService.js'
import { useToast } from '../../context/ToastContext.jsx'

export default function AllocatorDashboard() {
  const [summary, setSummary] = useState(null)
  const [unassigned, setUnassigned] = useState([])
  const [allocated, setAllocated] = useState([])
  const [investigators, setInvestigators] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [allocateTarget, setAllocateTarget] = useState(null)
  const [reallocateTarget, setReallocateTarget] = useState(null)
  const [investigatorId, setInvestigatorId] = useState('')
  const [reason, setReason] = useState('')
  const [saving, setSaving] = useState(false)
  const { showToast } = useToast()

  const loadData = async () => {
    setLoading(true)
    setError('')
    try {
      const [summaryRes, unassignedRes, allocatedRes, investigatorRes] = await Promise.all([
        allocatorService.getSummary(),
        allocatorService.getUnassigned(),
        allocatorService.getAllocated(),
        allocatorService.getInvestigators(),
      ])

      setSummary(summaryRes?.summary || summaryRes)
      setUnassigned(unassignedRes?.cases || unassignedRes || [])
      setAllocated(allocatedRes?.cases || allocatedRes || [])
      setInvestigators(investigatorRes?.investigators || investigatorRes || [])
    } catch (e) {
      setError(e?.normalizedMessage || 'Failed to load allocator data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const doAllocate = async () => {
    if (!allocateTarget || !investigatorId) return
    setSaving(true)
    try {
      await allocatorService.allocate({ caseId: allocateTarget.id, investigatorId })
      showToast('Case allocated successfully.', 'success')
      setAllocateTarget(null)
      setInvestigatorId('')
      loadData()
    } catch (e) {
      showToast(e?.normalizedMessage || 'Allocation failed.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const doReallocate = async () => {
    if (!reallocateTarget || !investigatorId || !reason.trim()) return
    setSaving(true)
    try {
      await allocatorService.reallocate(reallocateTarget.id, { investigatorId, reason })
      showToast('Case reallocated successfully.', 'success')
      setReallocateTarget(null)
      setInvestigatorId('')
      setReason('')
      loadData()
    } catch (e) {
      showToast(e?.normalizedMessage || 'Reallocation failed.', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <DashboardLayout title="Allocator Dashboard" breadcrumb="Dashboard / Allocator">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total FIRs Uploaded" value={summary?.totalFirs || 0} icon={FolderOpenDot} />
        <StatCard title="Unassigned FIRs" value={summary?.unassigned || 0} icon={Workflow} />
        <StatCard title="Allocated FIRs" value={summary?.allocated || 0} icon={UserCheck} />
        <StatCard title="Available Investigators" value={summary?.availableInvestigators || 0} icon={Users} />
      </section>

      <FIRUpload onUploaded={loadData} showToast={showToast} />

      {loading ? (
        <SkeletonLoader className="h-72" />
      ) : error ? (
        <ErrorState description={error} onRetry={loadData} />
      ) : (
        <>
          <section className="space-y-3 rounded-xl border border-borderColor bg-card/85 p-4">
            <h3 className="text-lg font-semibold text-textPrimary">Unassigned FIRs</h3>
            <DataTable
              columns={[
                { key: 'firNumber', label: 'FIR Number' },
                { key: 'title', label: 'Title' },
                { key: 'location', label: 'Location' },
                { key: 'priority', label: 'Priority', render: (v) => <PriorityBadge priority={v} /> },
                { key: 'uploadedDate', label: 'Uploaded Date' },
              ]}
              rows={unassigned}
              rowKey="id"
              actions={(row) => (
                <Button variant="ghost" onClick={() => setAllocateTarget(row)}>
                  Allocate
                </Button>
              )}
            />
          </section>

          <section className="space-y-3 rounded-xl border border-borderColor bg-card/85 p-4">
            <h3 className="text-lg font-semibold text-textPrimary">Allocated FIRs</h3>
            <DataTable
              columns={[
                { key: 'firNumber', label: 'FIR Number' },
                { key: 'title', label: 'Title' },
                { key: 'assignedInvestigator', label: 'Assigned Investigator' },
                { key: 'priority', label: 'Priority', render: (v) => <PriorityBadge priority={v} /> },
                { key: 'allocationDate', label: 'Allocation Date' },
              ]}
              rows={allocated}
              rowKey="id"
              actions={(row) => (
                <Button variant="ghost" onClick={() => setReallocateTarget(row)}>
                  Reallocate
                </Button>
              )}
            />
          </section>
        </>
      )}

      <Modal
        open={Boolean(allocateTarget)}
        onClose={() => setAllocateTarget(null)}
        title="Allocate FIR"
        footer={[
          <Button key="cancel" variant="secondary" onClick={() => setAllocateTarget(null)}>
            Cancel
          </Button>,
          <Button key="confirm" onClick={doAllocate} disabled={!investigatorId || saving}>
            {saving ? 'Allocating...' : 'Confirm Allocation'}
          </Button>,
        ]}
      >
        <Select
          id="investigator"
          label="Select Investigator"
          value={investigatorId}
          onChange={(e) => setInvestigatorId(e.target.value)}
          options={[
            { value: '', label: 'Choose investigator' },
            ...investigators.map((item) => ({
              value: String(item.id),
              label: `${item.name} (Open cases: ${item.openCases ?? 0})`,
            })),
          ]}
        />
      </Modal>

      <Modal
        open={Boolean(reallocateTarget)}
        onClose={() => setReallocateTarget(null)}
        title="Reallocate Case"
        footer={[
          <Button key="cancel" variant="secondary" onClick={() => setReallocateTarget(null)}>
            Cancel
          </Button>,
          <Button key="confirm" onClick={doReallocate} disabled={!investigatorId || !reason.trim() || saving}>
            {saving ? 'Saving...' : 'Confirm Reallocation'}
          </Button>,
        ]}
      >
        <div className="space-y-3">
          <Select
            id="reInvestigator"
            label="Select New Investigator"
            value={investigatorId}
            onChange={(e) => setInvestigatorId(e.target.value)}
            options={[
              { value: '', label: 'Choose investigator' },
              ...investigators.map((item) => ({
                value: String(item.id),
                label: `${item.name} (Open cases: ${item.openCases ?? 0})`,
              })),
            ]}
          />
          <Input id="reason" label="Reason" value={reason} onChange={(e) => setReason(e.target.value)} />
        </div>
      </Modal>
    </DashboardLayout>
  )
}
