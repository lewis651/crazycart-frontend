import { useEffect, useRef, useState } from 'react'
import './App.css'

function SupportPage() {
  const [messages, setMessages] = useState([])
  const [message, setMessage] = useState('')
  const [checking, setChecking] = useState(true)
  const [signedIn, setSignedIn] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const messageListRef = useRef(null)
  const followUpdatesRef = useRef(true)

  useEffect(() => {
    let active = true
    async function loadMessages() {
      try {
        const response = await fetch('/api/chat', { credentials: 'same-origin' })
        const result = await response.json()
        if (response.status === 401) {
          if (active) setSignedIn(false)
          return false
        }
        if (!response.ok) throw new Error(result.error || 'Could not load live chat.')
        if (active) {
          setSignedIn(true)
          setMessages(result.messages)
          setError('')
        }
        return true
      } catch (loadError) {
        if (active) setError(loadError.message)
        return true
      } finally {
        if (active) setChecking(false)
      }
    }
    loadMessages()
    const interval = window.setInterval(loadMessages, 5000)
    return () => {
      active = false
      window.clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    const messageList = messageListRef.current
    if (messageList && followUpdatesRef.current) {
      messageList.scrollTop = messageList.scrollHeight
    }
  }, [messages])

  async function sendMessage(event) {
    event.preventDefault()
    setSending(true)
    setError('')
    try {
      const response = await fetch('/api/chat/messages', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not send your message.')
      setMessages((current) => [...current, result.message])
      setMessage('')
    } catch (sendError) {
      setError(sendError.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <main id="MainContent" className="support-chat-page">
      <div className="collection-heading"><p className="eyebrow">CrazyCart support</p><h1>Chat with an agent</h1><p>Your message history appears here. Keep this page open to see new replies.</p></div>
      {checking ? <p>Checking your account…</p> : !signedIn ? (
        <section className="chat-signin">
          <h2>{error ? 'Chat unavailable' : 'Sign in to chat'}</h2>
          {error ? <p className="admin-error" role="alert">{error}</p> : <p>Live agent chat is available to signed-in customers.</p>}
          <a className="button button--dark" href="/account">Sign in or create an account</a>
        </section>
      ) : (
        <section className="support-chat" aria-label="Live chat">
          <div
            className="chat-message-list"
            aria-live="polite"
            ref={messageListRef}
            onScroll={(event) => {
              const list = event.currentTarget
              followUpdatesRef.current = list.scrollHeight - list.scrollTop - list.clientHeight < 80
            }}
          >
            {messages.length === 0 && <p className="admin-muted">Send a message to start your conversation with CrazyCart Support.</p>}
            {messages.map((entry) => <article className={`chat-message chat-message--${entry.role}`} key={entry.id}><strong>{entry.name}{entry.role === 'admin' ? ' · CrazyCart Support' : ''}</strong><p>{entry.body}</p><small>{new Date(entry.created_at).toLocaleString()}</small></article>)}
          </div>
          {error && <p className="checkout-message checkout-message--error" role="alert">{error}</p>}
          <form className="agent-reply-form" onSubmit={sendMessage}>
            <label htmlFor="customer-chat-message">Your message</label>
            <textarea id="customer-chat-message" rows="3" maxLength={2000} value={message} onChange={(event) => setMessage(event.target.value)} required />
            <button className="button button--dark" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
          </form>
        </section>
      )}
    </main>
  )
}

export default SupportPage
