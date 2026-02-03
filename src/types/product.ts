export type Product = {
  id: string
  barcode: string
  name: string
  created_at: string
}

export type ProductInsert = Omit<Product, 'id' | 'created_at'>
export type ProductUpdate = Partial<Omit<Product, 'id' | 'created_at'>>
