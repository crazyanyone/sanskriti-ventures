import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import {
  getAdminEmail,
  isAdminAuthenticated,
  loginAdmin,
} from '../../lib/adminAuth'
import { isSupabaseConfigured } from '../../lib/supabase'
import { contact } from '../../data/contact'
import './Admin.css'

export function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState(getAdminEmail())
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [authed, setAuthed] = useState<boolean | null>(null)

  useEffect(() => {
    void isAdminAuthenticated().then(setAuthed)
  }, [])

  if (authed === null) {
    return (
      <div className="admin-shell admin-shell--login">
        <p className="admin-login__lead">Checking session…</p>
      </div>
    )
  }

  if (authed) {
    return <Navigate to="/admin" replace />
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await loginAdmin(email, password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-shell admin-shell--login">
      <form className="admin-login" onSubmit={(e) => void onSubmit(e)}>
        <p className="admin-login__brand">{contact.company}</p>
        <h1>Admin login</h1>
        <p className="admin-login__lead">
          {isSupabaseConfigured
            ? 'Sign in with your Supabase admin account to manage the live catalog.'
            : 'Sign in to manage categories, products, and images.'}
        </p>
        {isSupabaseConfigured && (
          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError('')
              }}
              autoComplete="username"
              required
            />
          </label>
        )}
        <label>
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
            }}
            autoComplete="current-password"
            required
            autoFocus={!isSupabaseConfigured}
          />
        </label>
        {error && <p className="admin-error">{error}</p>}
        <button
          type="submit"
          className="btn btn--brass btn--lg"
          disabled={busy}
        >
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}
