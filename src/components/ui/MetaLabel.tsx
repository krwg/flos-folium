type MetaLabelProps = {
  label: string
  value: string
  className?: string
}

export function MetaLabel({ label, value, className = '' }: MetaLabelProps) {
  return (
    <div className={`space-y-1 ${className}`.trim()}>
      <p className="ff-meta">{label}</p>
      <p className="text-sm leading-snug text-ink-muted">{value}</p>
    </div>
  )
}
