import { cn } from '@/lib/cn'

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn('px-xl py-3xl border-t border-border', className)}>
      <span className="font-sans text-sm text-fg-muted">
        &copy; {new Date().getFullYear()} Pablo
      </span>
    </footer>
  )
}
