export function formatArchiveDate(isoDate: string): string {
  return isoDate.replaceAll('-', '.')
}

export function acquisitionYear(isoDate?: string): string | null {
  if (!isoDate) return null
  return isoDate.slice(0, 4)
}
