import type { Product } from '@/types/product'

export const MOCK_PRODUCT: Product = {
  id: '11111111-1111-1111-1111-111111111111',
  barcode: '7891234567890',
  name: 'Produto de teste',
  created_at: '2025-01-01T12:00:00.000Z',
}

export function createMockProduct(overrides: Partial<Product> = {}): Product {
  return { ...MOCK_PRODUCT, ...overrides }
}
