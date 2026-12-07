import type { WaterNeed } from '../types'

export type SeasonKey = 'summer' | 'shoulder' | 'winter'
export type PotSizeKey = '8' | '10' | '14' | '18'

const seasonFactor: Record<SeasonKey, number> = {
  summer: 1,
  shoulder: 1.35,
  winter: 2.1,
}

const potFactor: Record<PotSizeKey, number> = {
  '8': 0.85,
  '10': 1,
  '14': 1.2,
  '18': 1.4,
}

const waterNeedFactor: Record<WaterNeed, number> = {
  'very-low': 1.25,
  low: 1,
  moderate: 0.85,
}

export function estimateWateringIntervalDays(options: {
  baselineMin: number
  baselineMax: number
  waterNeed: WaterNeed
  season: SeasonKey
  potSize: PotSizeKey
}): { min: number; max: number } {
  const factor =
    seasonFactor[options.season] *
    potFactor[options.potSize] *
    waterNeedFactor[options.waterNeed]

  return {
    min: Math.max(3, Math.round(options.baselineMin * factor)),
    max: Math.max(4, Math.round(options.baselineMax * factor)),
  }
}
