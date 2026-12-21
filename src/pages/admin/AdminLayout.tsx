import { useEffect, useState } from 'react'
import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { isAdminAuthenticated, logoutAdmin } from '../../lib/adminAuth'
import { contact } from '../../data/contact'
import './Admin.css'

export function AdminLayout() {
  const navigate = useNavigate()
  const [authed, setAuthed] = useState<boolean | null>(null)

  useEffect(() => {
    void isAdminAuthenticated().then(setAuthed)
  }, [])

  if (authed === null) {
    return (
      <div className="admin-shell">
        <p>Checking session…</p>
      </div>
    )
  }

  if (!authed) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div>
          <p className="admin-topbar__brand">{contact.company}</p>
          <h1>Catalog admin</h1>
        </div>
        <div className="admin-topbar__actions">
          <Link to="/" className="btn btn--ghost-dark">
            View site
          </Link>
          <button
            type="button"
            className="btn btn--forest"
            onClick={() => {
              void logoutAdmin().then(() =>
                navigate('/admin/login', { replace: true }),
              )
            }}
          >
            Log out
          </button>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
