import type { Review } from '@/types/review'

export const MOCK_REVIEW: Review = {
  id: '22222222-2222-2222-2222-222222222222',
  product_id: '11111111-1111-1111-1111-111111111111',
  user_id: '33333333-3333-3333-3333-333333333333',
  rating: 4,
  comment: 'Comentário de teste para avaliação.',
  created_at: '2025-01-01T12:00:00.000Z',
}

export function createMockReview(overrides: Partial<Review> = {}): Review {
  return { ...MOCK_REVIEW, ...overrides }
}
