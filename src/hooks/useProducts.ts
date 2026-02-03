import { useCallback, useState } from 'react'
import { logger } from '@/lib/logger'
import * as productService from '@/lib/services/productService'
import type { Product, ProductInsert } from '@/types/product'

export function useProducts() {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<unknown>(null)

  const getByBarcode = useCallback(async (barcode: string) => {
    setLoading(true)
    setError(null)
    try {
      const data = await productService.getProductByBarcode(barcode)
      setProduct(data)
      return data
    } catch (e) {
      logger.debug('useProducts.getByBarcode.error', { barcode, error: e })
      setError(e)
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  const getById = useCallback(async (id: string) => {
    setLoading(true)
    setError(null)
    try {
      const data = await productService.getProductById(id)
      setProduct(data)
      return data
    } catch (e) {
      logger.debug('useProducts.getById.error', { id, error: e })
      setError(e)
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  const create = useCallback(async (payload: ProductInsert) => {
    setLoading(true)
    setError(null)
    try {
      const data = await productService.createProduct(payload)
      setProduct(data)
      return data
    } catch (e) {
      logger.debug('useProducts.create.error', { error: e })
      setError(e)
      throw e
    } finally {
      setLoading(false)
    }
  }, [])

  return { product, loading, error, getByBarcode, getById, create }
}
