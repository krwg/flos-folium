import { useI18n, type TranslationKey } from '../../lib/i18n'
import type { CareDifficulty, SunNeed, WaterNeed } from '../../types'

type CareProfileChartProps = {
  difficulty: CareDifficulty
  sun: SunNeed
  water: WaterNeed
}

const sunScore: Record<SunNeed, number> = {
  'full-sun': 4,
  bright: 3,
  'bright-indirect': 2,
  partial: 1,
}

const waterScore: Record<WaterNeed, number> = {
  'very-low': 1,
  low: 2,
  moderate: 3,
}

const difficultyScore: Record<CareDifficulty, number> = {
  easy: 1,
  moderate: 2,
  demanding: 3,
}

function waterNeedKey(need: WaterNeed): TranslationKey {
  if (need === 'moderate') return 'care.moderateWater'
  return `care.${need}` as TranslationKey
}

function Bar({
  label,
  valueLabel,
  score,
  max,
}: {
  label: string
  valueLabel: string
  score: number
  max: number
}) {
  const pct = Math.round((score / max) * 100)

  return (
    <div className="space-y-2">
      <div className="flex items-end justify-between gap-3">
        <p className="ff-meta">{label}</p>
        <p className="text-sm text-ink-muted">{valueLabel}</p>
      </div>
      <div className="h-2 bg-rule-soft">
        <div
          className="h-full bg-forest transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export function CareProfileChart({
  difficulty,
  sun,
  water,
}: CareProfileChartProps) {
  const { t } = useI18n()

  return (
    <div className="border border-rule bg-paper p-6 md:p-8">
      <h3 className="ff-display text-2xl text-ink">{t('specimen.careChart')}</h3>
      <div className="mt-6 space-y-5">
        <Bar
          label={t('specimen.sunNeed')}
          valueLabel={t(`care.${sun}`)}
          score={sunScore[sun]}
          max={4}
        />
        <Bar
          label={t('specimen.waterNeed')}
          valueLabel={t(waterNeedKey(water))}
          score={waterScore[water]}
          max={3}
        />
        <Bar
          label={t('specimen.difficulty')}
          valueLabel={t(`care.${difficulty}`)}
          score={difficultyScore[difficulty]}
          max={3}
        />
      </div>
    </div>
  )
}
