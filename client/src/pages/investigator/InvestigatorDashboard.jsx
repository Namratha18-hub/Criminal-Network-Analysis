import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, ClipboardList, LoaderCircle, Search, ShieldAlert } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout.jsx'
import StatCard from '../../components/common/StatCard.jsx'
import DataTable from '../../components/common/DataTable.jsx'
import Button from '../../components/common/Button.jsx'
import Input from '../../components/common/Input.jsx'
import Select from '../../components/common/Select.jsx'
import StatusBadge from '../../components/common/StatusBadge.jsx'
import PriorityBadge from '../../components/common/PriorityBadge.jsx'
import SkeletonLoader from '../../components/common/SkeletonLoader.jsx'
import ErrorState from '../../components/common/ErrorState.jsx'
import ConfirmationModal from '../../components/common/ConfirmationModal.jsx'
import CaseDetails from './CaseDetails.jsx'
import { investigatorService } from '../../services/investigatorService.js'
import { useToast } from '../../context/ToastContext.jsx'

const PAGE_SIZE = 8

export default function InvestigatorDashboard() {
  const [cases, setCases] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [priorityFilter, setPriorityFilter] = useState('ALL')
  const [page, setPage] = useState(1)
  const [selectedCase, setSelectedCase] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pendingUpdate, setPendingUpdate] = useState(null)
  const [saving, setSaving] = useState(false)
  const { showToast } = useToast()

  const fetchCases = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await investigatorService.getCases()
      setCases(data?.cases || data || [])
    } catch (e) {
      setError(e?.normalizedMessage || 'Failed to load investigator cases.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCases()
  }, [])

  const filtered = useMemo(() => {
    return cases.filter((item) => {
      const searchMatch =
        !search ||
        item.firNumber?.toLowerCase().includes(search.toLowerCase()) ||
        item.title?.toLowerCase().includes(search.toLowerCase())
      const statusMatch = statusFilter === 'ALL' || item.status === statusFilter
      const priorityMatch = priorityFilter === 'ALL' || item.priority === priorityFilter
      return searchMatch && statusMatch && priorityMatch
    })
  }, [cases, search, statusFilter, priorityFilter])

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))

  const stats = useMemo(() => {
    return {
      total: cases.length,
      inProgress: cases.filter((c) => c.status === 'IN_PROGRESS').length,
      review: cases.filter((c) => c.status === 'UNDER_REVIEW').length,
      completed: cases.filter((c) => c.status === 'COMPLETED' || c.status === 'CLOSED').length,
    }
  }, [cases])

  const openCase = async (item) => {
    setDetailsOpen(true)
    try {
      const data = await investigatorService.getCaseById(item.id)
      setSelectedCase(data?.case || data)
    } catch {
      setSelectedCase(item)
    }
  }

  const handleUpdateSubmission = ({ note, status }) => {
    setPendingUpdate({ note, status })
    setConfirmOpen(true)
  }

  const confirmUpdate = async () => {
    if (!selectedCase || !pendingUpdate) return
    setSaving(true)
    try {
      if (pendingUpdate.note) {
        await investigatorService.addCaseUpdate(selectedCase.id, { note: pendingUpdate.note })
      }
      if (pendingUpdate.status) {
        await investigatorService.updateCaseStatus(selectedCase.id, { status: pendingUpdate.status })
      }
      showToast('Case update saved successfully.', 'success')
      setConfirmOpen(false)
      setPendingUpdate(null)
      await fetchCases()
      if (detailsOpen) {
        const detail = await investigatorService.getCaseById(selectedCase.id)
        setSelectedCase(detail?.case || detail)
      }
    } catch (e) {
      showToast(e?.normalizedMessage || 'Failed to save update.', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <DashboardLayout title="Investigator Dashboard" breadcrumb="Dashboard / Investigator">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Assigned Cases" value={stats.total} icon={ClipboardList} />
        <StatCard title="In Progress" value={stats.inProgress} icon={LoaderCircle} />
        <StatCard title="Under Review" value={stats.review} icon={ShieldAlert} />
        <StatCard title="Completed" value={stats.completed} icon={CheckCircle2} />
      </section>

      <section className="rounded-xl border border-borderColor bg-card/80 p-4">
        <div className="grid gap-3 md:grid-cols-3">
          <Input id="search" label="Search by FIR or title" value={search} onChange={(e) => setSearch(e.target.value)} />
          <Select
            id="statusFilter"
            label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'ALL', label: 'All statuses' },
              { value: 'ASSIGNED', label: 'Assigned' },
              { value: 'IN_PROGRESS', label: 'In Progress' },
              { value: 'UNDER_REVIEW', label: 'Under Review' },
              { value: 'COMPLETED', label: 'Completed' },
            ]}
          />
          <Select
            id="priorityFilter"
            label="Filter by priority"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            options={[
              { value: 'ALL', label: 'All priorities' },
              { value: 'LOW', label: 'Low' },
              { value: 'MEDIUM', label: 'Medium' },
              { value: 'HIGH', label: 'High' },
              { value: 'CRITICAL', label: 'Critical' },
            ]}
          />
        </div>
      </section>

      <section className="space-y-3">
        {loading ? (
          <SkeletonLoader className="h-72" />
        ) : error ? (
          <ErrorState description={error} onRetry={fetchCases} />
        ) : (
          <>
            <DataTable
              columns={[
                { key: 'firNumber', label: 'FIR Number' },
                { key: 'title', label: 'Case Title' },
                { key: 'priority', label: 'Priority', render: (v) => <PriorityBadge priority={v} /> },
                { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v} /> },
                { key: 'assignedDate', label: 'Assigned Date' },
              ]}
              rows={paginated}
              rowKey="id"
              actions={(row) => (
                <Button variant="ghost" onClick={() => openCase(row)}>
                  <Search size={14} className="mr-1" /> View details
                </Button>
              )}
              emptyTitle="No assigned cases"
              emptyDescription="No case records were returned from the backend."
            />
            <div className="flex items-center justify-between">
              <p className="text-sm text-textSecondary">Page {page} of {pages}</p>
              <div className="flex gap-2">
                <Button variant="secondary" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Previous</Button>
                <Button variant="secondary" disabled={page === pages} onClick={() => setPage((p) => Math.min(pages, p + 1))}>Next</Button>
              </div>
            </div>
          </>
        )}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-borderColor bg-card/80 p-5">
          <h3 className="text-lg font-semibold">Network Graph</h3>
          <p className="mt-2 text-sm text-textSecondary">Coming Soon</p>
        </div>
        <div className="rounded-xl border border-borderColor bg-card/80 p-5">
          <h3 className="text-lg font-semibold">AI Flagged Leads</h3>
          <p className="mt-2 text-sm text-textSecondary">Coming Soon</p>
        </div>
      </section>

      <CaseDetails
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        caseData={selectedCase}
        onSubmitUpdate={handleUpdateSubmission}
        submitting={saving}
      />

      <ConfirmationModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Confirm case status update"
        description="Are you sure you want to submit these investigation updates?"
        confirmText="Submit Update"
        loading={saving}
        onConfirm={confirmUpdate}
      />
    </DashboardLayout>
  )
}
