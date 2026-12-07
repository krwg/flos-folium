import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../lib/i18n'

export function AboutPage() {
  const { t } = useI18n()
  useDocumentTitle(`${t('about.title')} · Flos & Folium`, {
    description: t('about.lead'),
    path: '#/about',
  })

  const principles = [
    t('about.principle1'),
    t('about.principle2'),
    t('about.principle3'),
    t('about.principle4'),
    t('about.principle5'),
  ]

  return (
    <>
      <PageIntro title={t('about.title')} lead={t('about.lead')} />
      <Container className="grid gap-14 py-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-20">
        <div className="space-y-12">
          <section>
            <h2 className="ff-display text-3xl text-ink">
              {t('about.collectionTitle')}
            </h2>
            <p className="mt-4 max-w-xl text-ink-muted md:text-lg">
              {t('about.collectionBody')}
            </p>
          </section>
          <section>
            <h2 className="ff-display text-3xl text-ink">
              {t('about.whyTitle')}
            </h2>
            <p className="mt-4 max-w-xl text-ink-muted md:text-lg">
              {t('about.whyBody')}
            </p>
          </section>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="ff-display text-3xl text-ink">
              {t('about.principlesTitle')}
            </h2>
            <ul className="mt-5 space-y-3">
              {principles.map((item) => (
                <li
                  key={item}
                  className="border-b border-rule py-3 text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="ff-display text-3xl text-ink">
              {t('about.techTitle')}
            </h2>
            <div className="mt-4 space-y-2 text-ink-muted">
              <p>{t('about.techStack')}</p>
              <p>{t('about.techHost')}</p>
              <p>{t('about.techVersion')}</p>
            </div>
          </section>
        </div>
      </Container>
    </>
  )
}
