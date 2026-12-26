import { useEffect, useState } from 'react'

async function sendAuthRequest(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })
  const result = response.status === 204 ? null : await response.json()

  if (!response.ok) {
    throw new Error(result?.error || 'The request could not be completed.')
  }
  return result
}

export default function AccountPage() {
  const [mode, setMode] = useState('login')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    sendAuthRequest('/api/auth/me', { signal: controller.signal })
      .then((result) => {
        if (!controller.signal.aborted) setUser(result.user)
      })
      .catch((requestError) => {
        if (!controller.signal.aborted && !/Not signed in/i.test(requestError.message)) {
          setError(requestError.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setNotice('')
    setSubmitting(true)

    const form = event.currentTarget
    const formData = new FormData(form)
    const body = {
      email: formData.get('email'),
      password: formData.get('password'),
    }
    if (mode === 'register') body.name = formData.get('name')

    try {
      const result = await sendAuthRequest(`/api/auth/${mode}`, {
        method: 'POST',
        body: JSON.stringify(body),
      })
      setUser(result.user)
      setNotice(mode === 'register' ? 'Your account is ready.' : 'You are signed in.')
      form.reset()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleLogout() {
    setError('')
    setNotice('')
    setSubmitting(true)
    try {
      await sendAuthRequest('/api/auth/logout', { method: 'POST' })
      setUser(null)
      setNotice('You are signed out.')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main id="MainContent" className="content-page account-page">
      <div className="collection-heading">
        <h1>Your account</h1>
        <p>Sign in or create an account to get started.</p>
      </div>
      <section className="account-panel" aria-live="polite">
        {error && <p className="account-message account-message--error" role="alert">{error}</p>}
        {notice && <p className="account-message" role="status">{notice}</p>}
        {loading ? (
          <p className="account-loading">Checking your account…</p>
        ) : user ? (
          <div className="account-signed-in">
            <h2>Welcome, {user.name}</h2>
            <p>{user.email}</p>
            {user.role === 'admin' && <a className="button button--dark account-submit" href="/admin">Open admin dashboard</a>}
            <button className="button button--dark account-submit" type="button" onClick={handleLogout} disabled={submitting}>
              {submitting ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        ) : (
          <>
            <div className="account-tabs" role="tablist" aria-label="Account access">
              <button
                className={mode === 'login' ? 'is-active' : ''}
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login')
                  setError('')
                  setNotice('')
                }}
              >
                Sign in
              </button>
              <button
                className={mode === 'register' ? 'is-active' : ''}
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => {
                  setMode('register')
                  setError('')
                  setNotice('')
                }}
              >
                Create account
              </button>
            </div>
            <form className="account-form" onSubmit={handleSubmit}>
              {mode === 'register' && (
                <label>
                  Name
                  <input name="name" type="text" autoComplete="name" maxLength={100} required />
                </label>
              )}
              <label>
                Email
                <input name="email" type="email" autoComplete="email" maxLength={254} required />
              </label>
              <label>
                Password
                <input
                  name="password"
                  type="password"
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  minLength={mode === 'register' ? 12 : undefined}
                  maxLength={128}
                  required
                />
                {mode === 'register' && <span className="account-hint">Use at least 12 characters.</span>}
              </label>
              <button className="button button--dark account-submit" type="submit" disabled={submitting}>
                {submitting
                  ? (mode === 'register' ? 'Creating account…' : 'Signing in…')
                  : (mode === 'register' ? 'Create account' : 'Sign in')}
              </button>
            </form>
          </>
        )}
      </section>
    </main>
  )
}
