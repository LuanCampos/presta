import { useCallback, useState } from 'react'
import { logger } from '@/lib/logger'
import * as reviewService from '@/lib/services/reviewService'
import type { Review, ReviewInsert } from '@/types/review'

export function useReviews() {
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

  const create = useCallback(async (payload: ReviewInsert) => {
    setLoading(true)
    setError(null)
    try {
      const data = await reviewService.createReview(payload)
      setReviews((prev) => [data, ...prev])
      return data
    } catch (e) {
      logger.debug('useReviews.create.error', { error: e })
      setError(e)
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  return { reviews, loading, error, getByProductId, getByUserId, create }
}
