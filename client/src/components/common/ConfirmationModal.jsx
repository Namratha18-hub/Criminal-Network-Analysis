import Button from './Button.jsx'
import Modal from './Modal.jsx'

export default function ConfirmationModal({
  open,
  title = 'Confirm action',
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onClose,
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={[
        <Button key="cancel" variant="secondary" onClick={onClose} disabled={loading}>
          {cancelText}
        </Button>,
        <Button key="confirm" variant="primary" onClick={onConfirm} disabled={loading}>
          {loading ? 'Please wait...' : confirmText}
        </Button>,
      ]}
    >
      <p className="text-sm text-textSecondary">{description}</p>
    </Modal>
  )
}
