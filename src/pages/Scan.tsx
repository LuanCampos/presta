import { useLanguage } from '@/i18n'
import { ScanView } from '@/components/scan/ScanView'

export const Scan = () => {
  const { t } = useLanguage()

  return (
    <main className="container mx-auto flex flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-bold">{t.scan.title}</h1>
      <ScanView placeholder={t.scan.placeholder} />
    </main>
  )
}
