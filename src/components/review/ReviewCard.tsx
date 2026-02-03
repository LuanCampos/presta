import * as React from 'react'
import type { Review } from '@/types/review'
import { RatingStars } from '@/components/common/RatingStars'
import { cn } from '@/lib/utils'

type ReviewCardProps = {
  review: Review
  className?: string
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review, className }) => {
  return (
    <article
      className={cn(
        'rounded-lg border bg-card p-4 text-card-foreground shadow-sm',
        className,
      )}
    >
      <RatingStars value={review.rating} readonly size="sm" />
      {review.comment && <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>}
    </article>
  )
}
