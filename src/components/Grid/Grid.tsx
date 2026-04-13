import { type ReactNode } from 'react'
import { cn } from '@/lib/cn'

const colsMap = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
} as const

const gapMap = {
  sm: 'gap-sm',
  md: 'gap-lg',
  lg: 'gap-xl',
  xl: 'gap-3xl',
} as const

interface GridProps {
  columns?: keyof typeof colsMap
  gap?: keyof typeof gapMap
  className?: string
  children: ReactNode
}

export function Grid({ columns = 2, gap = 'lg', className, children }: GridProps) {
  return (
    <div className={cn('grid', colsMap[columns], gapMap[gap], className)}>
      {children}
    </div>
  )
}
