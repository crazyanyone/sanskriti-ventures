import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ADMIN_PASSWORD } from '../../data/catalogTypes'
import { isAdminAuthenticated, loginAdmin } from '../../lib/adminAuth'
import { contact } from '../../data/contact'
import './Admin.css'

export function AdminLogin() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (loginAdmin(password, ADMIN_PASSWORD)) {
      navigate('/admin', { replace: true })
      return
    }
    setError('Incorrect password. Try again.')
  }

  return (
    <div className="admin-shell admin-shell--login">
      <form className="admin-login" onSubmit={onSubmit}>
        <p className="admin-login__brand">{contact.company}</p>
        <h1>Admin login</h1>
        <p className="admin-login__lead">
          Sign in to manage categories, products, and images.
        </p>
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
            autoFocus
          />
        </label>
        {error && <p className="admin-error">{error}</p>}
        <button type="submit" className="btn btn--brass btn--lg">
          Sign in
        </button>
      </form>
    </div>
  )
}
