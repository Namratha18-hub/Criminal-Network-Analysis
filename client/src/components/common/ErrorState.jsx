import Button from './Button.jsx'

export default function ErrorState({ title = 'Something went wrong', description, onRetry }) {
  return (
    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-center">
      <h3 className="text-lg font-semibold text-rose-300">{title}</h3>
      <p className="mt-2 text-sm text-textSecondary">{description}</p>
      {onRetry ? (
        <div className="mt-4">
          <Button onClick={onRetry}>Retry</Button>
        </div>
      ) : null}
    </div>
  )
}
