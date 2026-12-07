type Row = { label: string; value: string }

export function DefinitionTable({ rows }: { rows: Row[] }) {
  return (
    <dl>
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
        >
          <dt className="ff-meta">{row.label}</dt>
          <dd className="text-sm text-ink md:text-base">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function MatrixTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto border border-rule">
      <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row.label}
              className={index % 2 === 0 ? 'bg-paper' : 'bg-surface/60'}
            >
              <th
                scope="row"
                className="ff-meta w-[40%] border-b border-rule px-4 py-3 font-normal"
              >
                {row.label}
              </th>
              <td className="border-b border-rule px-4 py-3 text-ink">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function TileTable({ rows }: { rows: Row[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {rows.map((row) => (
        <div
          key={row.label}
          className="border border-rule bg-paper px-4 py-4"
        >
          <p className="ff-meta">{row.label}</p>
          <p className="mt-2 text-sm leading-snug text-ink md:text-base">
            {row.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export function SpineTable({ rows }: { rows: Row[] }) {
  return (
    <ol className="relative space-y-0 border-l border-forest/40 pl-6">
      {rows.map((row) => (
        <li key={row.label} className="relative pb-6 last:pb-0">
          <span className="absolute -left-[1.54rem] top-1.5 h-2.5 w-2.5 rounded-full bg-forest" />
          <p className="ff-meta">{row.label}</p>
          <p className="mt-1 font-mono text-sm tracking-[0.02em] text-ink">
            {row.value}
          </p>
        </li>
      ))}
    </ol>
  )
}
