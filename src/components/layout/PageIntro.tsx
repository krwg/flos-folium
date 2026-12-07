import type { ReactNode } from 'react'
import { Container } from './Container'

type PageIntroProps = {
  eyebrow?: string
  title: string
  lead: string
  meta?: ReactNode
}

export function PageIntro({ eyebrow, title, lead, meta }: PageIntroProps) {
  return (
    <Container className="border-b border-rule py-12 md:py-16">
      {eyebrow ? <p className="ff-meta mb-4">{eyebrow}</p> : null}
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end">
        <div>
          <h1 className="ff-display text-[clamp(2.5rem,6vw,4.5rem)] text-ink">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-base text-ink-muted md:text-lg">
            {lead}
          </p>
        </div>
        {meta ? <div className="space-y-2 md:justify-self-end">{meta}</div> : null}
      </div>
    </Container>
  )
}
