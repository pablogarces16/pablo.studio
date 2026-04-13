import { type ReactNode } from 'react'
import { cn } from '@/lib/cn'

const sizeMap = {
  sm: 'max-w-[40rem]',
  md: 'max-w-[60rem]',
  lg: 'max-w-[75rem]',
} as const

interface ContainerProps {
  size?: keyof typeof sizeMap
  className?: string
  children: ReactNode
}

export function Container({ size = 'md', className, children }: ContainerProps) {
  return (
    <div className={cn('w-full mx-auto px-xl', sizeMap[size], className)}>
      {children}
    </div>
  )
}
