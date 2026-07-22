const SESSION_KEY = 'sv-admin-session'
const SESSION_TTL_MS = 1000 * 60 * 60 * 8 // 8 hours

type Session = { ok: true; expiresAt: number }

function readSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Session
    if (!parsed?.ok || typeof parsed.expiresAt !== 'number') return null
    if (Date.now() > parsed.expiresAt) {
      sessionStorage.removeItem(SESSION_KEY)
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export function isAdminAuthenticated(): boolean {
  return readSession() !== null
}

export function loginAdmin(password: string, expected: string): boolean {
  if (password !== expected) return false
  const session: Session = { ok: true, expiresAt: Date.now() + SESSION_TTL_MS }
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return true
}

export function logoutAdmin(): void {
  sessionStorage.removeItem(SESSION_KEY)
}
