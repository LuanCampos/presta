import { supabase } from '@/lib/supabase'
import type { Product, ProductInsert } from '@/types/product'

const TABLE = 'products'

function getClient() {
  if (!supabase) throw new Error('Supabase not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
  return supabase
}

export async function getProductByBarcode(barcode: string): Promise<Product | null> {
  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .eq('barcode', barcode)
    .maybeSingle()
  if (error) throw error
  return data as Product | null
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  return data as Product | null
}

export async function createProduct(payload: ProductInsert): Promise<Product> {
  const { data, error } = await getClient()
    .from(TABLE)
    .insert(payload)
    .select()
    .single()
  if (error) throw error
  return data as Product
}
