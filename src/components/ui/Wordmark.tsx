import { Link } from 'react-router-dom'

type WordmarkProps = {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'text-xl md:text-2xl',
  md: 'text-2xl md:text-[1.75rem]',
  lg: 'text-3xl md:text-4xl',
}

export function Wordmark({ className = '', size = 'md' }: WordmarkProps) {
  return (
    <Link
      to="/"
      className={`ff-display text-ink no-underline transition-opacity duration-300 hover:opacity-70 ${sizes[size]} ${className}`.trim()}
      aria-label="Flos & Folium"
    >
      Flos <span className="text-forest italic">&</span> Folium
    </Link>
  )
}
