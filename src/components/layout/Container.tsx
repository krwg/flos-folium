import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'header' | 'footer' | 'main'
}

export function Container({
  children,
  className = '',
  as: Tag = 'div',
}: ContainerProps) {
  return <Tag className={`ff-container ${className}`.trim()}>{children}</Tag>
}
