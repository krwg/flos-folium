export type Locale = 'en' | 'ru'

export type LocalizedString = {
  en: string
  ru: string
}

export type SpecimenStatus =
  | 'thriving'
  | 'stable'
  | 'recovering'
  | 'dormant'

export type CareDifficulty = 'easy' | 'moderate' | 'demanding'

export type SunNeed = 'full-sun' | 'bright' | 'partial' | 'bright-indirect'

export type WaterNeed = 'very-low' | 'low' | 'moderate'

export type ObservationType =
  | 'acquired'
  | 'watered'
  | 'repotted'
  | 'new-leaf'
  | 'location'
  | 'health'
  | 'fertilized'
  | 'other'

export type Observation = {
  id: string
  date: string
  type: ObservationType
  title: LocalizedString
  description: LocalizedString
  image?: string
}

export type ImageCredit = {
  source: string
  license: string
  author?: string
  url?: string
}

export type NativeRegionId =
  | 'southern-africa'
  | 'madagascar'
  | 'mexico'
  | 'southern-cone'
  | 'east-africa'

export type SpecimenTraits = {
  plantType: LocalizedString
  habit: LocalizedString
  heightCm?: { min: number; max: number }
  widthCm?: { min: number; max: number }
  leafColor?: LocalizedString
  leafType?: LocalizedString
  bloom?: LocalizedString
  lifespan?: LocalizedString
  growthRate?: LocalizedString
  hardiness?: LocalizedString
  nativeRange?: LocalizedString
  plantingSeason?: LocalizedString
  nativeRegions?: NativeRegionId[]
}

export type SpecimenCareProfile = {
  difficulty: CareDifficulty
  sun: SunNeed
  water: WaterNeed
  light: LocalizedString
  watering: LocalizedString
  humidity?: LocalizedString
  substrate: LocalizedString
  climate: LocalizedString
  maintenance: LocalizedString
  fertiliser?: LocalizedString
  propagation?: LocalizedString
  toxicity?: LocalizedString
  commonProblems: LocalizedString[]
  pros: LocalizedString[]
  cons: LocalizedString[]
  facts: LocalizedString[]
  waterBaselineDays: { min: number; max: number }
}

export type Specimen = {
  id: string
  accessionNumber: string
  slug: string
  scientificName: string
  commonName: LocalizedString
  family?: string
  genus?: string
  species?: string
  cultivar?: string
  description: LocalizedString
  acquiredAt?: string
  acquiredFrom?: LocalizedString
  location?: {
    zone: string
    position: number
    notes?: LocalizedString
  }
  pot: {
    material: LocalizedString
    color: LocalizedString
  }
  status: SpecimenStatus
  images: {
    cover: string
    gallery: string[]
    credits?: ImageCredit[]
  }
  botanicalIllustration?: string
  traits?: SpecimenTraits
  careProfile?: SpecimenCareProfile
  care?: {
    light?: LocalizedString
    watering?: LocalizedString
    humidity?: LocalizedString
    substrate?: LocalizedString
  }
  observations: Observation[]
  taxonomy?: {
    kingdom?: string
    order?: string
    family?: string
    genus?: string
    species?: string
  }
  featured?: boolean
}

export type JournalEntry = {
  id: string
  slug: string
  date: string
  title: LocalizedString
  excerpt: LocalizedString
  body: LocalizedString
  specimenId?: string
  image?: string
  featured?: boolean
}
