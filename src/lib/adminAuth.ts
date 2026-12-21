import { requireSupabase, isSupabaseConfigured } from './supabase'

const ADMIN_EMAIL =
  import.meta.env.VITE_ADMIN_EMAIL?.trim() || 'admin@sanskritiventures.local'
const ADMIN_PASSWORD =
  import.meta.env.VITE_ADMIN_PASSWORD?.trim() || 'sanskriti2026'

export function getAdminEmail(): string {
  return ADMIN_EMAIL
}

export function getExpectedAdminPassword(): string {
  return ADMIN_PASSWORD
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isSupabaseConfigured) {
    return sessionStorage.getItem('sv-admin-session') !== null
  }

  const client = requireSupabase()
  const { data } = await client.auth.getSession()
  return Boolean(data.session)
}

/** Local-only password gate when Supabase is not configured. */
export function loginAdminLocal(password: string): boolean {
  if (password !== ADMIN_PASSWORD) return false
  sessionStorage.setItem(
    'sv-admin-session',
    JSON.stringify({ ok: true, expiresAt: Date.now() + 1000 * 60 * 60 * 8 }),
  )
  return true
}

export async function loginAdmin(
  email: string,
  password: string,
): Promise<void> {
  if (!isSupabaseConfigured) {
    if (!loginAdminLocal(password)) {
      throw new Error('Incorrect password.')
    }
    return
  }

  const client = requireSupabase()
  const { error } = await client.auth.signInWithPassword({
    email: email.trim(),
    password,
  })
  if (error) throw error
}

export async function logoutAdmin(): Promise<void> {
  sessionStorage.removeItem('sv-admin-session')
  if (!isSupabaseConfigured) return
  const client = requireSupabase()
  await client.auth.signOut()
}
