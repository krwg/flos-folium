import { Link, type To } from 'react-router-dom'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'ghost' | 'text'

type SharedProps = {
  children: ReactNode
  variant?: Variant
  className?: string
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined
  }

type ButtonAsLink = SharedProps & {
  to: To
  className?: string
}

const variants: Record<Variant, string> = {
  primary:
    'border border-forest bg-forest text-ivory hover:bg-ink hover:border-ink',
  ghost:
    'border border-rule bg-transparent text-ink hover:border-forest hover:text-forest',
  text: 'border border-transparent bg-transparent text-forest hover:text-ink',
}

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium tracking-[0.02em] transition-colors duration-300'

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, variant = 'primary', className = '' } = props
  const classes = `${base} ${variants[variant]} ${className}`.trim()

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    )
  }

  const buttonProps = props as ButtonAsButton

  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={classes}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
      aria-label={buttonProps['aria-label']}
    >
      {children}
    </button>
  )
}
