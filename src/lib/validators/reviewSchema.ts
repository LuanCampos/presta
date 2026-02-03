import { z } from 'zod'
import { MIN_RATING, MAX_RATING } from '@/lib/config/rating'
import { MIN_COMMENT_LENGTH, MAX_COMMENT_LENGTH } from '@/lib/config/review'

export const reviewSchema = z.object({
  productId: z.string().uuid(),
  rating: z.number().min(MIN_RATING).max(MAX_RATING),
  comment: z.string().min(MIN_COMMENT_LENGTH).max(MAX_COMMENT_LENGTH),
})

export type ReviewInput = z.infer<typeof reviewSchema>
