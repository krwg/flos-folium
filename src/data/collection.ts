import { journalEntries } from './journal'
import { specimens } from './specimens'
import type { Specimen, SpecimenStatus } from '../types'
import { acquisitionYear } from '../lib/format'

export function getSpecimens() {
  return specimens
}

export function getFeaturedSpecimens() {
  return specimens.filter((specimen) => specimen.featured)
}

export function getSpecimenBySlug(slug: string) {
  return specimens.find((specimen) => specimen.slug === slug)
}

export function getSpecimenById(id: string) {
  return specimens.find((specimen) => specimen.id === id)
}

export function getJournalEntries() {
  return [...journalEntries].sort((a, b) => b.date.localeCompare(a.date))
}

export function getJournalEntryBySlug(slug: string) {
  return journalEntries.find((entry) => entry.slug === slug)
}

export function getLatestJournalEntries(limit = 3) {
  return getJournalEntries().slice(0, limit)
}

export function getCollectionStats() {
  const families = new Set(
    specimens
      .map((specimen) => specimen.family)
      .filter((family): family is string => Boolean(family)),
  )

  const species = new Set(specimens.map((specimen) => specimen.scientificName))

  return {
    specimens: specimens.length,
    species: species.size,
    families: families.size,
    journalEntries: journalEntries.length,
  }
}

export function getBotanicalFamilies() {
  return [...new Set(specimens.map((s) => s.family).filter(Boolean) as string[])].sort()
}

export function getAcquisitionYears() {
  return [
    ...new Set(
      specimens
        .map((s) => acquisitionYear(s.acquiredAt))
        .filter((year): year is string => Boolean(year)),
    ),
  ].sort((a, b) => b.localeCompare(a))
}

export function getStatuses(): SpecimenStatus[] {
  return [...new Set(specimens.map((s) => s.status))]
}

export type SpecimenFilters = {
  query: string
  family: string
  status: string
  year: string
}

export function filterSpecimens(filters: SpecimenFilters): Specimen[] {
  const q = filters.query.trim().toLowerCase()

  return specimens.filter((specimen) => {
    if (filters.family && specimen.family !== filters.family) return false
    if (filters.status && specimen.status !== filters.status) return false
    if (filters.year && acquisitionYear(specimen.acquiredAt) !== filters.year) {
      return false
    }

    if (!q) return true

    const haystack = [
      specimen.accessionNumber,
      specimen.scientificName,
      specimen.commonName.en,
      specimen.commonName.ru,
      specimen.family ?? '',
      specimen.genus ?? '',
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(q)
  })
}

export function getRelatedSpecimens(specimen: Specimen, limit = 3) {
  if (!specimen.family) return []
  return specimens
    .filter((item) => item.id !== specimen.id && item.family === specimen.family)
    .slice(0, limit)
}

export function getWindowSpecimens() {
  return [...specimens]
    .filter((specimen) => specimen.location?.zone === 'WINDOW-01')
    .sort((a, b) => (a.location?.position ?? 0) - (b.location?.position ?? 0))
}

export const windowMeta = {
  orientation: {
    en: 'East-facing',
    ru: 'Восточная ориентация',
  },
  light: {
    en: 'Soft morning light, bright indirect for most of the day',
    ru: 'Мягкий утренний свет, большую часть дня яркий рассеянный',
  },
  observedAt: '2026-12-05',
  location: {
    en: 'Domestic windowsill, single ledge',
    ru: 'Домашний подоконник, одна полка',
  },
  note: {
    en: 'Schematic composition of the sill. Not a photographic survey.',
    ru: 'Схематическая композиция подоконника. Не фотографическая съёмка.',
  },
}
