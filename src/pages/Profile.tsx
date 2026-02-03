import { useLanguage } from '@/i18n'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'

export const Profile = () => {
  const { t } = useLanguage()
  const { user, loading, signOut } = useAuth()

  if (loading) {
    return <p className="text-muted-foreground">{t.common.loading}</p>
  }

  return (
    <main className="container mx-auto flex flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-bold">{t.profile.title}</h1>
      {user ? (
        <>
          <p className="text-muted-foreground">{user.email}</p>
          <Button variant="outline" onClick={() => signOut()}>
            {t.profile.signOut}
          </Button>
        </>
      ) : (
        <p className="text-muted-foreground">{t.profile.signIn}</p>
      )}
    </main>
  )
}
