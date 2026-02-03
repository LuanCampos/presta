import { Link } from 'react-router-dom'
import { useLanguage } from '@/i18n'
import { Button } from '@/components/ui/button'
import { ReviewCard } from '@/components/review/ReviewCard'
import type { Review } from '@/types/review'
import { ScanLine } from 'lucide-react'

const DUMMY_REVIEWS: Review[] = [
  {
    id: '1',
    product_id: 'p1',
    user_id: 'u1',
    rating: 5,
    comment: 'Produto excelente, entrega rápida.',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    product_id: 'p2',
    user_id: 'u2',
    rating: 4,
    comment: 'Bom custo-benefício. Recomendo.',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    product_id: 'p3',
    user_id: 'u3',
    rating: 3,
    comment: 'Na média. Atende ao esperado.',
    created_at: new Date().toISOString(),
  },
]

export const Home = () => {
  const { t } = useLanguage()

  return (
    <main className="container mx-auto flex flex-col gap-10 px-4 py-8">
      <section className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-foreground">{t.home.title}</h1>
        <p className="text-muted-foreground">{t.home.subtitle}</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/scan" className="inline-flex items-center gap-2">
              <ScanLine className="h-4 w-4" aria-hidden />
              {t.home.ctaScan}
            </Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link to="/my-reviews">{t.nav.myReviews}</Link>
          </Button>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-medium text-foreground">{t.home.recentReviews}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DUMMY_REVIEWS.map((review) => (
            <li key={review.id}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
