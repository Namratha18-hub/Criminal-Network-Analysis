import PriorityBadge from '../common/PriorityBadge.jsx'
import StatusBadge from '../common/StatusBadge.jsx'

export default function CaseCard({ caseItem }) {
  return (
    <div className="rounded-lg border border-borderColor bg-card/90 p-3">
      <p className="text-xs text-textSecondary">{caseItem.firNumber}</p>
      <h4 className="mt-1 text-sm font-semibold text-textPrimary">{caseItem.title}</h4>
      <div className="mt-2 flex items-center gap-2">
        <PriorityBadge priority={caseItem.priority} />
        <StatusBadge status={caseItem.status} />
      </div>
      <p className="mt-2 text-xs text-textSecondary">Assigned: {caseItem.assignedInvestigator || 'Unassigned'}</p>
    </div>
  )
}
