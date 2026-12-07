import { useEffect } from 'react'
import { useI18n } from '../../lib/i18n'

const SITE_URL = 'https://krwg.github.io/flos-folium'

export function JsonLd() {
  const { t, locale } = useI18n()

  useEffect(() => {
    const id = 'ff-jsonld'
    let script = document.getElementById(id) as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = id
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }

    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: t('meta.siteTitle'),
      description: t('meta.siteDescription'),
      url: SITE_URL,
      inLanguage: [locale, locale === 'ru' ? 'en' : 'ru'],
      isPartOf: {
        '@type': 'WebSite',
        name: 'Flos & Folium',
        url: SITE_URL,
      },
      about: {
        '@type': 'Thing',
        name: t('home.statementTitle'),
      },
    })
  }, [t, locale])

  return null
}
