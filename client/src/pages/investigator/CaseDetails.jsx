import { useState } from 'react'
import Modal from '../../components/common/Modal.jsx'
import Button from '../../components/common/Button.jsx'
import Select from '../../components/common/Select.jsx'
import Input from '../../components/common/Input.jsx'
import ActivityTimeline from '../../components/cases/ActivityTimeline.jsx'
import StatusBadge from '../../components/common/StatusBadge.jsx'
import { CASE_STATUSES } from '../../utils/constants.js'

const statusFlow = {
  [CASE_STATUSES.ASSIGNED]: [CASE_STATUSES.IN_PROGRESS],
  [CASE_STATUSES.IN_PROGRESS]: [CASE_STATUSES.UNDER_REVIEW],
  [CASE_STATUSES.UNDER_REVIEW]: [],
}

export default function CaseDetails({ open, onClose, caseData, onSubmitUpdate, submitting }) {
  const [note, setNote] = useState('')
  const [nextStatus, setNextStatus] = useState('')

  const options = (statusFlow[caseData?.status] || []).map((status) => ({
    value: status,
    label: status.replace('_', ' '),
  }))

  const submit = () => {
    onSubmitUpdate({ note, status: nextStatus || undefined })
    setNote('')
    setNextStatus('')
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Case ${caseData?.firNumber || ''}`}
      footer={[
        <Button key="cancel" variant="secondary" onClick={onClose} disabled={submitting}>
          Close
        </Button>,
        <Button key="save" onClick={submit} disabled={submitting || (!note.trim() && !nextStatus)}>
          {submitting ? 'Saving...' : 'Save update'}
        </Button>,
      ]}
    >
      {caseData ? (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <p className="text-xs text-textSecondary">Case Title</p>
              <p className="text-sm text-textPrimary">{caseData.title}</p>
            </div>
            <div>
              <p className="text-xs text-textSecondary">Status</p>
              <StatusBadge status={caseData.status} />
            </div>
            <div>
              <p className="text-xs text-textSecondary">Location</p>
              <p className="text-sm text-textPrimary">{caseData.location || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-textSecondary">Uploaded Date</p>
              <p className="text-sm text-textPrimary">{caseData.uploadedDate || '-'}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-textSecondary">Description</p>
            <p className="text-sm text-textPrimary">{caseData.description || 'No description available.'}</p>
          </div>

          <div className="space-y-3 rounded-lg border border-borderColor bg-slate-900/40 p-3">
            <Input id="note" label="Add Investigation Note" value={note} onChange={(e) => setNote(e.target.value)} />
            <Select
              id="status"
              label="Change Status"
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value)}
              options={[{ value: '', label: 'No change' }, ...options]}
            />
          </div>

          <div>
            <h4 className="mb-2 text-sm font-medium text-textSecondary">Case Update Timeline</h4>
            <ActivityTimeline items={caseData.timeline || []} />
          </div>
        </div>
      ) : null}
    </Modal>
  )
}
