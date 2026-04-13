import { cn } from '@/lib/cn'

interface ImageProps {
  src?: string
  alt?: string
  aspectRatio?: string
  rounded?: boolean
  className?: string
}

export function Image({
  src,
  alt = '',
  aspectRatio = '4/3',
  rounded = false,
  className,
}: ImageProps) {
  return (
    <div
      className={cn('relative overflow-hidden bg-bg-subtle', rounded && 'rounded-md', className)}
      style={{ aspectRatio }}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
      ) : (
        <div className="w-full h-full bg-bg-subtle" />
      )}
    </div>
  )
}
