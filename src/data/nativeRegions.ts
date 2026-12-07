import type { LocalizedString, NativeRegionId } from '../types'

export type NativeRegion = {
  id: NativeRegionId
  label: LocalizedString
  lat: number
  lon: number
}

export const nativeRegions: Record<NativeRegionId, NativeRegion> = {
  'southern-africa': {
    id: 'southern-africa',
    label: {
      en: 'Southern Africa',
      ru: 'Южная Африка',
    },
    lat: -29,
    lon: 25,
  },
  madagascar: {
    id: 'madagascar',
    label: {
      en: 'Madagascar',
      ru: 'Мадагаскар',
    },
    lat: -19.5,
    lon: 46.5,
  },
  mexico: {
    id: 'mexico',
    label: {
      en: 'Mexico',
      ru: 'Мексика',
    },
    lat: 23.5,
    lon: -102,
  },
  'southern-cone': {
    id: 'southern-cone',
    label: {
      en: 'Southern Brazil, Uruguay, NE Argentina',
      ru: 'Юг Бразилии, Уругвай, СВ Аргентины',
    },
    lat: -30,
    lon: -55,
  },
  'east-africa': {
    id: 'east-africa',
    label: {
      en: 'Tanzania, East Africa',
      ru: 'Танзания, Восточная Африка',
    },
    lat: -6.5,
    lon: 35,
  },
}
