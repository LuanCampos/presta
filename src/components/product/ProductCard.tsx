import * as React from 'react'
import type { Product } from '@/types/product'
import { cn } from '@/lib/utils'

type ProductCardProps = {
  product: Product
  className?: string
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  return (
    <article
      className={cn(
        'rounded-lg border bg-card p-4 text-card-foreground shadow-sm',
        className,
      )}
    >
      <h3 className="font-medium">{product.name}</h3>
      <p className="text-sm text-muted-foreground">{product.barcode}</p>
    </article>
  )
}
