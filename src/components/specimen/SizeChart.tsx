import { useI18n } from '../../lib/i18n'

type Range = { min: number; max: number }

type SizeChartProps = {
  heightCm?: Range
  widthCm?: Range
}

type SizeRow = {
  key: string
  label: string
  range: Range
}

function ScaleBar({ range, scaleMax }: { range: Range; scaleMax: number }) {
  const start = (range.min / scaleMax) * 100
  const end = (range.max / scaleMax) * 100
  const width = Math.max(end - start, 0.8)

  return (
    <div className="relative h-7 w-full border border-rule bg-surface">
      <div
        className="absolute inset-y-0 bg-forest/75"
        style={{ left: `${start}%`, width: `${width}%` }}
        aria-hidden
      />
      <div
        className="absolute inset-y-0 w-px bg-ink"
        style={{ left: `${start}%` }}
        aria-hidden
      />
      <div
        className="absolute inset-y-0 w-px bg-ink"
        style={{ left: `${end}%` }}
        aria-hidden
      />
    </div>
  )
}

export function SizeChart({ heightCm, widthCm }: SizeChartProps) {
  const { t } = useI18n()
  const rows: SizeRow[] = []
  if (heightCm) {
    rows.push({
      key: 'height',
      label: t('specimen.height'),
      range: heightCm,
    })
  }
  if (widthCm) {
    rows.push({
      key: 'width',
      label: t('specimen.width'),
      range: widthCm,
    })
  }

  if (rows.length === 0) return null

  const maxValue = Math.max(...rows.map((row) => row.range.max), 10)
  const scaleMax = Math.ceil(maxValue / 10) * 10
  const ticks = Array.from({ length: scaleMax / 10 + 1 }, (_, i) => i * 10)
  const unit = t('specimen.cm')

  return (
    <div className="border border-rule bg-paper p-5 sm:p-6 md:p-8">
      <h3 className="ff-display text-2xl text-ink">{t('specimen.sizeChart')}</h3>
      <p className="mt-2 text-sm text-ink-muted">{t('specimen.sizeChartLead')}</p>

      <div className="mt-6 space-y-5 md:hidden">
        {rows.map((row) => (
          <div key={row.key} className="space-y-2">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm text-ink">{row.label}</p>
              <p className="font-mono text-sm text-ink">
                {row.range.min}–{row.range.max} {unit}
              </p>
            </div>
            <ScaleBar range={row.range} scaleMax={scaleMax} />
          </div>
        ))}
        <div className="relative h-5">
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute top-0 -translate-x-1/2 font-mono text-[10px] text-ink-faint"
              style={{ left: `${(tick / scaleMax) * 100}%` }}
            >
              {tick}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-rule">
              <th scope="col" className="ff-meta pb-3 pr-4 font-normal">
                {t('specimen.sizeDimension')}
              </th>
              <th scope="col" className="ff-meta pb-3 pr-4 text-right font-normal">
                {t('specimen.sizeMin')}
              </th>
              <th scope="col" className="ff-meta pb-3 pr-4 text-right font-normal">
                {t('specimen.sizeMax')}
              </th>
              <th scope="col" className="ff-meta w-[52%] pb-3 font-normal">
                {t('specimen.sizeScale')} ({unit})
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-b border-rule/80">
                <th
                  scope="row"
                  className="py-4 pr-4 text-sm font-normal text-ink"
                >
                  {row.label}
                </th>
                <td className="py-4 pr-4 text-right font-mono text-sm text-ink">
                  {row.range.min}
                </td>
                <td className="py-4 pr-4 text-right font-mono text-sm text-ink">
                  {row.range.max}
                </td>
                <td className="py-4">
                  <ScaleBar range={row.range} scaleMax={scaleMax} />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3} />
              <td className="relative h-6 pt-2">
                {ticks.map((tick) => (
                  <span
                    key={tick}
                    className="absolute top-2 -translate-x-1/2 font-mono text-[10px] text-ink-faint"
                    style={{ left: `${(tick / scaleMax) * 100}%` }}
                  >
                    {tick}
                  </span>
                ))}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}
