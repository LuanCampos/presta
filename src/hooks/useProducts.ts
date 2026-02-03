import { useCallback, useState } from 'react'
import { toast } from 'sonner'
import { logger } from '@/lib/logger'
import * as productService from '@/lib/services/productService'
import type { Product, ProductInsert } from '@/types/product'
import { useLanguage } from '@/i18n'

export function useProducts() {
  const { t } = useLanguage()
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

  const create = useCallback(
    async (payload: ProductInsert) => {
      setLoading(true)
      setError(null)
      try {
        const data = await productService.createProduct(payload)
        setProduct(data)
        toast.success(t.toast.saved)
        return data
      } catch (e) {
        logger.error('product.create.failed', { error: e })
        toast.error(t.toast.errorSaving)
        setError(e)
        throw e
      } finally {
        setLoading(false)
      }
    },
    [t],
  )

  return { product, loading, error, getByBarcode, getById, create }
}
