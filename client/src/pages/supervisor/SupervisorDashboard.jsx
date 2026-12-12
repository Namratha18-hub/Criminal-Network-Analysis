import { useEffect, useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { AlertTriangle, BriefcaseBusiness, Clock3, Eye, FolderDot, Workflow } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout.jsx'
import StatCard from '../../components/common/StatCard.jsx'
import ChartCard from '../../components/charts/ChartCard.jsx'
import Select from '../../components/common/Select.jsx'
import CaseCard from '../../components/cases/CaseCard.jsx'
import DataTable from '../../components/common/DataTable.jsx'
import SkeletonLoader from '../../components/common/SkeletonLoader.jsx'
import ErrorState from '../../components/common/ErrorState.jsx'
import { supervisorService } from '../../services/supervisorService.js'

const statusColumns = ['UNASSIGNED', 'ASSIGNED', 'IN_PROGRESS', 'UNDER_REVIEW', 'CLOSED']
const pieColors = ['#64748b', '#22d3ee', '#14b8a6', '#f59e0b', '#22c55e']

export default function SupervisorDashboard() {
  const [summary, setSummary] = useState(null)
  const [investigators, setInvestigators] = useState([])
  const [cases, setCases] = useState([])
  const [activity, setActivity] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [investigatorFilter, setInvestigatorFilter] = useState('ALL')

  const loadData = async () => {
    setLoading(true)
    setError('')
    try {
      const [summaryRes, investigatorRes, caseRes, activityRes] = await Promise.all([
        supervisorService.getSummary(),
        supervisorService.getInvestigators(),
        supervisorService.getCases(),
        supervisorService.getActivity(),
      ])

      setSummary(summaryRes?.summary || summaryRes)
      setInvestigators(investigatorRes?.investigators || investigatorRes || [])
      setCases(caseRes?.cases || caseRes || [])
      setActivity((activityRes?.activities || activityRes || []).slice(0, 20))
    } catch (e) {
      setError(e?.normalizedMessage || 'Failed to load supervisor data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const filteredCases = useMemo(() => {
    if (investigatorFilter === 'ALL') return cases
    return cases.filter((item) => String(item.assignedInvestigatorId) === investigatorFilter)
  }, [cases, investigatorFilter])

  const statusData = useMemo(
    () =>
      statusColumns.map((status) => ({
        name: status,
        value: filteredCases.filter((item) => item.status === status).length,
      })),
    [filteredCases],
  )

  const workloadData = investigators.map((i) => ({ name: i.name, open: i.openCases || i.assignedCases || 0 }))
  const progressData = [
    { name: 'Assigned', value: summary?.assigned || 0 },
    { name: 'In Progress', value: summary?.inProgress || 0 },
    { name: 'Review', value: summary?.underReview || 0 },
    { name: 'Closed', value: summary?.closed || 0 },
  ]

  return (
    <DashboardLayout title="Supervisor Command Center" breadcrumb="Dashboard / Supervisor">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatCard title="Total Cases" value={summary?.totalCases || 0} icon={BriefcaseBusiness} />
        <StatCard title="Unassigned" value={summary?.unassigned || 0} icon={FolderDot} />
        <StatCard title="In Progress" value={summary?.inProgress || 0} icon={Workflow} />
        <StatCard title="Under Review" value={summary?.underReview || 0} icon={Eye} />
        <StatCard title="Closed" value={summary?.closed || 0} icon={Clock3} />
        <StatCard title="Overdue Cases" value={summary?.overdue || 0} icon={AlertTriangle} />
      </section>

      {loading ? (
        <SkeletonLoader className="h-72" />
      ) : error ? (
        <ErrorState description={error} onRetry={loadData} />
      ) : (
        <>
          <section className="rounded-xl border border-borderColor bg-card/85 p-4">
            <h3 className="mb-3 text-lg font-semibold text-textPrimary">Investigator Performance</h3>
            <DataTable
              columns={[
                { key: 'name', label: 'Investigator Name' },
                { key: 'assignedCases', label: 'Assigned Cases' },
                { key: 'inProgress', label: 'In Progress' },
                { key: 'underReview', label: 'Under Review' },
                { key: 'closed', label: 'Closed' },
                { key: 'lastActivity', label: 'Last Activity' },
              ]}
              rows={investigators}
              rowKey="id"
            />
          </section>

          <section className="rounded-xl border border-borderColor bg-card/85 p-4">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <h3 className="text-lg font-semibold text-textPrimary">Case Status Board</h3>
              <div className="w-64">
                <Select
                  id="investigatorFilter"
                  label="Filter by investigator"
                  value={investigatorFilter}
                  onChange={(e) => setInvestigatorFilter(e.target.value)}
                  options={[
                    { value: 'ALL', label: 'All investigators' },
                    ...investigators.map((item) => ({ value: String(item.id), label: item.name })),
                  ]}
                />
              </div>
            </div>
            <div className="grid gap-3 xl:grid-cols-5">
              {statusColumns.map((column) => (
                <div key={column} className="rounded-lg border border-borderColor bg-slate-900/45 p-3">
                  <h4 className="mb-3 text-xs font-semibold tracking-wide text-accentCyan">{column}</h4>
                  <div className="space-y-2">
                    {filteredCases.filter((item) => item.status === column).map((caseItem) => (
                      <CaseCard key={caseItem.id} caseItem={caseItem} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-4 xl:grid-cols-3">
            <ChartCard title="Cases by Status - Donut Chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95}>
                    {statusData.map((_, index) => (
                      <Cell key={index} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Investigator Workload - Bar Chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workloadData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="open" fill="#14b8a6" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Case Progress Overview">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#22d3ee" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </section>

          <section className="rounded-xl border border-borderColor bg-card/85 p-4">
            <h3 className="mb-3 text-lg font-semibold text-textPrimary">Recent Activity (Latest 20)</h3>
            <DataTable
              columns={[
                { key: 'user', label: 'User' },
                { key: 'action', label: 'Action' },
                { key: 'resource', label: 'Resource' },
                { key: 'timestamp', label: 'Timestamp' },
              ]}
              rows={activity}
              rowKey="id"
            />
          </section>
        </>
      )}
    </DashboardLayout>
  )
}
