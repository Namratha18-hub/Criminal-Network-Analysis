import EmptyState from './EmptyState.jsx'

export default function DataTable({ columns = [], rows = [], rowKey = 'id', actions, emptyTitle, emptyDescription }) {
  if (!rows.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-borderColor">
      <table className="min-w-full bg-card/70 text-sm">
        <thead className="bg-slate-900/80 text-left text-textSecondary">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 font-medium">
                {col.label}
              </th>
            ))}
            {actions ? <th className="px-4 py-3 font-medium">Action</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]} className="border-t border-borderColor/70 text-textPrimary">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3">
                  {col.render ? col.render(row[col.key], row) : row[col.key] ?? '-'}
                </td>
              ))}
              {actions ? <td className="px-4 py-3">{actions(row)}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
