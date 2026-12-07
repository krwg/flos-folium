import { useMemo, useState } from 'react'
import {
  estimateWateringIntervalDays,
  type PotSizeKey,
  type SeasonKey,
} from '../../lib/waterCalculator'
import { useI18n } from '../../lib/i18n'
import type { WaterNeed } from '../../types'

type WaterCalculatorProps = {
  baselineMin: number
  baselineMax: number
  waterNeed: WaterNeed
}

const selectClass =
  'min-h-11 w-full border border-rule bg-paper px-3 text-sm text-ink outline-none focus:border-forest'

export function WaterCalculator({
  baselineMin,
  baselineMax,
  waterNeed,
}: WaterCalculatorProps) {
  const { t } = useI18n()
  const [season, setSeason] = useState<SeasonKey>('summer')
  const [potSize, setPotSize] = useState<PotSizeKey>('10')

  const estimate = useMemo(
    () =>
      estimateWateringIntervalDays({
        baselineMin,
        baselineMax,
        waterNeed,
        season,
        potSize,
      }),
    [baselineMin, baselineMax, waterNeed, season, potSize],
  )

  return (
    <section
      aria-labelledby="water-calc-title"
      className="border border-rule bg-surface/50 p-6 md:p-8"
    >
      <h3 id="water-calc-title" className="ff-display text-2xl text-ink">
        {t('care.waterCalculator')}
      </h3>
      <p className="mt-3 max-w-2xl text-sm text-ink-muted">
        {t('care.waterCalculatorLead')}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="ff-meta mb-2 block">{t('care.season')}</span>
          <select
            className={selectClass}
            value={season}
            onChange={(event) => setSeason(event.target.value as SeasonKey)}
          >
            <option value="summer">{t('care.seasonSummer')}</option>
            <option value="shoulder">{t('care.seasonShoulder')}</option>
            <option value="winter">{t('care.seasonWinter')}</option>
          </select>
        </label>

        <label className="block">
          <span className="ff-meta mb-2 block">{t('care.potSize')}</span>
          <select
            className={selectClass}
            value={potSize}
            onChange={(event) => setPotSize(event.target.value as PotSizeKey)}
          >
            <option value="8">{t('care.potCm').replace('{size}', '8')}</option>
            <option value="10">{t('care.potCm').replace('{size}', '10')}</option>
            <option value="14">{t('care.potCm').replace('{size}', '14')}</option>
            <option value="18">{t('care.potCm').replace('{size}', '18')}</option>
          </select>
        </label>
      </div>

      <p className="ff-display mt-8 text-4xl text-forest">
        {estimate.min}–{estimate.max}
        <span className="ml-2 text-lg text-ink-muted">
          {t('care.daysBetween')}
        </span>
      </p>
      <p className="mt-3 text-sm text-ink-muted">{t('care.waterDisclaimer')}</p>
    </section>
  )
}
