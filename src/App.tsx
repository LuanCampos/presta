import { Toaster } from 'sonner'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { LanguageProvider, useLanguage } from '@/i18n'
import { Home } from '@/pages/Home'
import { Scan } from '@/pages/Scan'
import { MyReviews } from '@/pages/MyReviews'
import { Profile } from '@/pages/Profile'

function Nav() {
  const { t } = useLanguage()
  return (
    <nav className="border-b bg-background px-4 py-3">
      <ul className="flex gap-4">
        <li>
          <Link to="/" className="text-primary hover:underline">
            {t.nav.home}
          </Link>
        </li>
        <li>
          <Link to="/scan" className="text-muted-foreground hover:text-foreground">
            {t.nav.scan}
          </Link>
        </li>
        <li>
          <Link to="/my-reviews" className="text-muted-foreground hover:text-foreground">
            {t.nav.myReviews}
          </Link>
        </li>
        <li>
          <Link to="/profile" className="text-muted-foreground hover:text-foreground">
            {t.nav.profile}
          </Link>
        </li>
      </ul>
    </nav>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/scan" element={<Scan />} />
      <Route path="/my-reviews" element={<MyReviews />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  )
}

export const App = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <BrowserRouter>
            <Toaster richColors position="top-center" />
            <Nav />
            <AppRoutes />
          </BrowserRouter>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
