import { supabase } from '@/lib/supabase'
import type { Review, ReviewInsert } from '@/types/review'

const TABLE = 'reviews'

function getClient() {
  if (!supabase) throw new Error('Supabase not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
  return supabase
}

export async function getReviewsByProductId(productId: string): Promise<Review[]> {
  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .eq('product_id', productId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as Review[]
}

export async function getReviewsByUserId(userId: string): Promise<Review[]> {
  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as Review[]
}

export async function createReview(payload: ReviewInsert): Promise<Review> {
  const { data, error } = await getClient()
    .from(TABLE)
    .insert(payload)
    .select()
    .single()
  if (error) throw error
  return data as Review
}
