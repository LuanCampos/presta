import { useCallback, useState } from 'react'
import { toast } from 'sonner'
import { logger } from '@/lib/logger'
import * as reviewService from '@/lib/services/reviewService'
import type { Review, ReviewInsert } from '@/types/review'
import { useLanguage } from '@/i18n'

export function useReviews() {
  const { t } = useLanguage()
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<unknown>(null)

  const getByProductId = useCallback(async (productId: string) => {
    setLoading(true)
    setError(null)
    try {
      const data = await reviewService.getReviewsByProductId(productId)
      setReviews(data)
      return data
    } catch (e) {
      logger.debug('useReviews.getByProductId.error', { productId, error: e })
      setError(e)
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  const getByUserId = useCallback(async (userId: string) => {
    setLoading(true)
    setError(null)
    try {
      const data = await reviewService.getReviewsByUserId(userId)
      setReviews(data)
      return data
    } catch (e) {
      logger.debug('useReviews.getByUserId.error', { userId, error: e })
      setError(e)
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  const create = useCallback(
    async (payload: ReviewInsert) => {
      setLoading(true)
      setError(null)
      try {
        const data = await reviewService.createReview(payload)
        setReviews((prev) => [data, ...prev])
        toast.success(t.toast.saved)
        return data
      } catch (e) {
        logger.error('review.create.failed', { error: e })
        toast.error(t.toast.errorSaving)
        setError(e)
        throw e
      } finally {
        setLoading(false)
      }
    },
    [t],
  )

  return { reviews, loading, error, getByProductId, getByUserId, create }
}
