import { usePageMeta } from './usePageMeta'

type DocumentTitleOptions = {
  description?: string
  path?: string
  image?: string
  type?: string
}

export function useDocumentTitle(
  title: string,
  options: DocumentTitleOptions = {},
) {
  usePageMeta({ title, ...options })
}
