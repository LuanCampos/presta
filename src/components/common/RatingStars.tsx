import * as React from 'react'
import { cn } from '@/lib/utils'

const MAX_STARS = 5

type RatingStarsProps = {
  value: number
  max?: number
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  onChange?: (value: number) => void
  className?: string
}

const sizeClasses = {
  sm: 'size-4',
  md: 'size-6',
  lg: 'size-8',
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  value,
  max = MAX_STARS,
  readonly = false,
  size = 'md',
  onChange,
  className,
}) => {
  const [hover, setHover] = React.useState<number | null>(null)
  const display = hover ?? value
  const s = sizeClasses[size]

  const handleClick = (rating: number) => {
    if (!readonly && onChange) onChange(rating)
  }

  return (
    <div className={cn('flex gap-0.5', className)} role="img" aria-label={`Rating: ${value} of ${max}`}>
      {Array.from({ length: max }, (_, i) => i + 1).map((rating) => (
        <button
          key={rating}
          type="button"
          disabled={readonly}
          className={cn(
            'rounded p-0.5 transition-colors',
            readonly ? 'cursor-default' : 'cursor-pointer hover:opacity-80',
          )}
          onMouseEnter={() => !readonly && setHover(rating)}
          onMouseLeave={() => setHover(null)}
          onClick={() => handleClick(rating)}
          aria-label={`${rating} star${rating > 1 ? 's' : ''}`}
        >
          <span
            className={cn(
              'inline-block',
              s,
              display >= rating ? 'text-yellow-400' : 'text-muted-foreground opacity-40',
            )}
          >
            ★
          </span>
        </button>
      ))}
    </div>
  )
}
