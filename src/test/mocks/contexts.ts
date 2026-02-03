import type { User } from '@/types/user'
import { MOCK_USER_ID } from './user'
import { pt } from '@/i18n/translations/pt'

/** AuthContext value para vi.mock('@/contexts/AuthContext'). useAuth() retornará isso. */
export const MOCK_AUTH_CONTEXT_LOGGED_IN = {
  user: { id: MOCK_USER_ID, email: 'test@example.com' } as User,
  loading: false,
  signIn: async () => {},
  signOut: async () => {},
}

/** AuthContext value com usuário não logado. */
export const MOCK_AUTH_CONTEXT_LOGGED_OUT = {
  user: null as User | null,
  loading: false,
  signIn: async () => {},
  signOut: async () => {},
}

/** LanguageContext value para vi.mock('@/contexts/...'). useLanguage() retornará isso. */
export const MOCK_LANGUAGE_CONTEXT = {
  t: pt,
  locale: 'pt' as const,
  setLocale: () => {},
}
