import { useLanguage } from '@/i18n'

export const MyReviews = () => {
  const { t } = useLanguage()

  return (
    <main className="container mx-auto flex flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-bold">{t.myReviews.title}</h1>
      <p className="text-muted-foreground">{t.myReviews.empty}</p>
    </main>
  )
}
