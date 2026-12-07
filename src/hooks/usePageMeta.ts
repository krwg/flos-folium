import { useEffect } from 'react'
import { useI18n } from '../lib/i18n'

const SITE_URL = 'https://krwg.github.io/flos-folium'

type PageMetaOptions = {
  title: string
  description?: string
  image?: string
  type?: string
  path?: string
}

function upsertMeta(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"]`,
  )
  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    document.head.appendChild(element)
  }
  element.href = href
}

export function usePageMeta({
  title,
  description,
  image,
  type = 'website',
  path = '',
}: PageMetaOptions) {
  const { locale, t } = useI18n()
  const resolvedDescription = description ?? t('meta.siteDescription')
  const resolvedImage =
    image ?? `${SITE_URL}/assets/images/reference/delosperma-echinatum-1.webp`
  const url = `${SITE_URL}/${path.replace(/^\//, '')}`

  useEffect(() => {
    document.title = title
    document.documentElement.lang = locale

    upsertMeta('meta[name="description"]', 'name', 'description', resolvedDescription)
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      resolvedDescription,
    )
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage)

    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title)
    upsertMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      resolvedDescription,
    )
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', url)
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage)
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Flos & Folium')
    upsertMeta(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      locale === 'ru' ? 'ru_RU' : 'en_US',
    )
    upsertMeta(
      'meta[property="og:locale:alternate"]',
      'property',
      'og:locale:alternate',
      locale === 'ru' ? 'en_US' : 'ru_RU',
    )

    upsertLink('canonical', url)
  }, [title, resolvedDescription, resolvedImage, type, url, locale])
}
