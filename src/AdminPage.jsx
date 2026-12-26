import { useCallback, useEffect, useState } from 'react'
import './App.css'
import { products } from './catalog'

const sections = [
  ['overview', 'Overview'],
  ['orders', 'Orders'],
  ['customizations', 'Customizations'],
  ['contacts', 'Contact messages'],
  ['chats', 'Live chats'],
]

function moneyFromCents(cents) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(cents) / 100)
}

function paymentMethodLabel(method) {
  return {
    apple_pay: 'Apple Pay',
    bitcoin: 'Bitcoin',
    chime: 'Chime',
  }[method] || method
}

function dateLabel(value) {
  return new Date(value).toLocaleString()
}

function InfoCard({ title, value, details, copyText }) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(copyText)
      setCopied(true)
      setCopyError('')
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopyError('Could not copy. Please select and copy this information manually.')
    }
  }
  return (
    <article className="admin-record">
      <div className="admin-record__heading">
        <h3>{title}</h3>
        <button className="admin-copy" type="button" onClick={copy}>{copied ? 'Copied' : 'Copy information'}</button>
      </div>
      {details}
      {copyError && <p className="admin-error" role="alert">{copyError}</p>}
      <small>{dateLabel(value)}</small>
    </article>
  )
}

export default function AdminPage() {
  const [dashboard, setDashboard] = useState(null)
  const [activeSection, setActiveSection] = useState('overview')
  const [selectedChat, setSelectedChat] = useState(null)
  const [chatMessages, setChatMessages] = useState([])
  const [reply, setReply] = useState('')
  const [error, setError] = useState('')
  const [chatError, setChatError] = useState('')
  const [copyError, setCopyError] = useState('')
  const [sending, setSending] = useState(false)

  const fetchDashboard = useCallback(async () => {
    const response = await fetch('/api/admin/dashboard', { credentials: 'same-origin' })
    const result = await response.json()
    if (!response.ok) {
      if (response.status === 401) throw new Error('Sign in with the administrator account to open this page.')
      if (response.status === 403) throw new Error('Access denied. Set ADMIN_EMAIL to this account’s email in backend/.env.')
      throw new Error(result.error || 'Could not load the admin dashboard.')
    }
    return result
  }, [])

  useEffect(() => {
    let active = true
    fetchDashboard()
      .then((result) => {
        if (active) {
          setDashboard(result)
          setError('')
        }
      })
      .catch((loadError) => { if (active) setError(loadError.message) })
    return () => { active = false }
  }, [fetchDashboard])

  useEffect(() => {
    if (!dashboard) return undefined
    let active = true
    const interval = window.setInterval(() => {
      fetchDashboard()
        .then((result) => {
          if (active) {
            setDashboard(result)
            setError('')
          }
        })
        .catch((loadError) => { if (active) setError(loadError.message) })
    }, 15000)
    return () => {
      active = false
      window.clearInterval(interval)
    }
  }, [dashboard, fetchDashboard])

  useEffect(() => {
    if (!selectedChat) return undefined
    let active = true
    async function loadMessages() {
      try {
        const response = await fetch(`/api/admin/chat/${selectedChat.id}`, { credentials: 'same-origin' })
        const result = await response.json()
        if (!response.ok) throw new Error(result.error || 'Could not load this conversation.')
        if (active) {
          setChatMessages(result.messages)
          setChatError('')
        }
      } catch (loadError) {
        if (active) setChatError(loadError.message)
      }
    }
    loadMessages()
    const interval = window.setInterval(loadMessages, 5000)
    return () => {
      active = false
      window.clearInterval(interval)
    }
  }, [selectedChat])

  async function sendReply(event) {
    event.preventDefault()
    setSending(true)
    setChatError('')
    try {
      const response = await fetch(`/api/admin/chat/${selectedChat.id}/messages`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: reply }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not send the reply.')
      setChatMessages((messages) => [...messages, result.message])
      setReply('')
      setDashboard(await fetchDashboard())
    } catch (sendError) {
      setChatError(sendError.message)
    } finally {
      setSending(false)
    }
  }

  if (!dashboard && !error) return <main id="MainContent" className="admin-page"><p>Loading admin dashboard…</p></main>
  if (error && !dashboard) {
    return (
      <main id="MainContent" className="admin-page">
        <h1>Admin dashboard</h1>
        <p className="admin-error" role="alert">{error}</p>
        <a className="button button--dark" href="/account">Sign in</a>
      </main>
    )
  }
  if (!dashboard) return null

  const stats = dashboard.stats
  const currentSection = sections.find(([id]) => id === activeSection)?.[1]
  return (
    <main id="MainContent" className="admin-page">
      <div className="admin-header">
        <div><p className="eyebrow">CrazyCart operations</p><h1>Admin dashboard</h1></div>
        <p>Signed in as {dashboard.admin.name} · {dashboard.admin.email}</p>
      </div>
      <nav className="admin-tabs" aria-label="Admin sections">
        {sections.map(([id, label]) => (
          <button className={activeSection === id ? 'is-active' : ''} type="button" key={id} onClick={() => setActiveSection(id)}>{label}</button>
        ))}
      </nav>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <section className="admin-section" aria-labelledby="admin-section-heading">
        <h2 id="admin-section-heading" className="visually-hidden">{currentSection}</h2>
        {activeSection === 'overview' && (
          <div className="admin-stat-grid">
            <article><span>Registered customers</span><strong>{Number(stats.registered_users).toLocaleString()}</strong></article>
            <article><span>Total orders</span><strong>{Number(stats.total_orders).toLocaleString()}</strong></article>
            <article><span>Amount requested</span><strong>{moneyFromCents(stats.total_amount_due_cents)}</strong></article>
            <article><span>Reserve orders</span><strong>{Number(stats.reserve_orders).toLocaleString()}</strong></article>
            <article><span>Customization requests</span><strong>{Number(stats.customization_requests).toLocaleString()}</strong></article>
            <article><span>Contact messages</span><strong>{Number(stats.contact_submissions).toLocaleString()}</strong></article>
            <article><span>Live chat conversations</span><strong>{Number(stats.chat_conversations).toLocaleString()}</strong></article>
            <p className="admin-muted">Dashboard data refreshes automatically. Amounts are customer-requested, not collected payments.</p>
          </div>
        )}

        {activeSection === 'orders' && (
          <div className="admin-record-list">
            {dashboard.orders.length === 0 && <p>No orders yet.</p>}
            {dashboard.orders.map((order) => (
              <InfoCard key={order.id} title={`Order #${order.id}`} value={order.createdAt}
                copyText={[
                  `Order #${order.id}`, `Name: ${order.name}`, `Email: ${order.email}`, `Phone number: ${order.phone}`,
                  `Street address: ${order.addressLine1}`, `Apartment / suite: ${order.addressLine2 || 'Not provided'}`,
                  `City: ${order.city}`, `State / region: ${order.region}`, `ZIP / postal code: ${order.postalCode}`,
                  `Country: ${order.country}`, `Payment plan: ${order.paymentPlan === 'reserve' ? '50% reserve' : 'Full payment'}`,
                  `Payment method: ${paymentMethodLabel(order.paymentMethod)}`,
                  `Subtotal: ${moneyFromCents(order.subtotalCents)}`, `Amount requested: ${moneyFromCents(order.amountDueCents)}`,
                  `Items: ${order.items.map((item) => `${item.quantity} x ${item.name} (${moneyFromCents(item.unitPriceCents)} each)`).join('; ')}`,
                ].join('\n')}
                details={<dl className="admin-record__body admin-order-details">
                  <div><dt>Name</dt><dd>{order.name}</dd></div>
                  <div><dt>Email</dt><dd>{order.email}</dd></div>
                  <div><dt>Phone number</dt><dd>{order.phone}</dd></div>
                  <div><dt>Street address</dt><dd>{order.addressLine1}</dd></div>
                  <div><dt>Apartment / suite</dt><dd>{order.addressLine2 || 'Not provided'}</dd></div>
                  <div><dt>City</dt><dd>{order.city}</dd></div>
                  <div><dt>State / region</dt><dd>{order.region}</dd></div>
                  <div><dt>ZIP / postal code</dt><dd>{order.postalCode}</dd></div>
                  <div><dt>Country</dt><dd>{order.country}</dd></div>
                  <div><dt>Payment plan</dt><dd>{order.paymentPlan === 'reserve' ? '50% reserve' : 'Full payment'}</dd></div>
                  <div><dt>Payment method</dt><dd>{paymentMethodLabel(order.paymentMethod)}</dd></div>
                  <div><dt>Subtotal</dt><dd>{moneyFromCents(order.subtotalCents)}</dd></div>
                  <div><dt>Amount requested</dt><dd>{moneyFromCents(order.amountDueCents)}</dd></div>
                  <div className="admin-order-details__wide">
                    <dt>Items</dt>
                    <dd><ul>{order.items.map((item, index) => <li key={`${item.name}-${index}`}>{item.quantity} × {item.name} ({moneyFromCents(item.unitPriceCents)} each)</li>)}</ul></dd>
                  </div>
                </dl>}
              />
            ))}
          </div>
        )}

        {activeSection === 'customizations' && (
          <div className="admin-record-list">
            {dashboard.customizations.length === 0 && <p>No customization requests yet.</p>}
            {dashboard.customizations.map((request) => {
              const cartNames = request.cartSlugs.map((slug) => products.find((product) => product.slug === slug)?.name || slug)
              return (
                <InfoCard key={request.id} title={`Customization #${request.id} · ${request.name}`} value={request.createdAt}
                  copyText={`Customization #${request.id}\nOrder #${request.orderId}\nCustomer: ${request.name}\nEmail: ${request.email}\nCarts: ${cartNames.join(', ')}\nCustomization price: ${moneyFromCents(request.customizationFeeCents)}\nDesign: ${request.description}\nDesign image: ${window.location.origin}${request.designUrl}`}
                  details={<div className="admin-record__body">
                    <p>Order #{request.orderId} · {request.email}</p>
                    <p><strong>Selected carts:</strong> {cartNames.join(', ')}</p>
                    <p><strong>Customization price:</strong> {moneyFromCents(request.customizationFeeCents)}</p>
                    <p>{request.description}</p>
                    <img className="admin-design-image" src={request.designUrl} alt={`Customer design for customization ${request.id}`} />
                  </div>}
                />
              )
            })}
          </div>
        )}

        {activeSection === 'contacts' && (
          <div className="admin-record-list">
            {dashboard.contacts.length === 0 && <p>No contact messages yet.</p>}
            {dashboard.contacts.map((contact) => (
              <InfoCard key={contact.id} title={`Contact #${contact.id} · ${contact.name}`} value={contact.createdAt}
                copyText={`Contact #${contact.id}\nName: ${contact.name}\nEmail: ${contact.email}\nOrder: ${contact.orderReference || 'Not provided'}\nMessage: ${contact.message}`}
                details={<div className="admin-record__body"><p>{contact.email}{contact.orderReference ? ` · Order ${contact.orderReference}` : ''}</p><p>{contact.message}</p></div>}
              />
            ))}
          </div>
        )}

        {activeSection === 'chats' && (
          <div className="admin-chat-layout">
            <div className="admin-chat-list">
              {dashboard.chats.length === 0 && <p>No live chats yet.</p>}
              {dashboard.chats.map((chat) => (
                <button className={selectedChat?.id === chat.id ? 'is-active' : ''} type="button" key={chat.id} onClick={() => setSelectedChat(chat)}>
                  <strong>{chat.name}</strong><span>{chat.email}</span><small>{chat.lastMessage || 'No messages'}</small>
                </button>
              ))}
            </div>
            {selectedChat ? (
              <div className="admin-chat-thread">
                <div className="admin-record__heading">
                  <h3>Chat with {selectedChat.name}</h3>
                  <button className="admin-copy" type="button" onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(chatMessages.map((message) => `${message.name}: ${message.body}`).join('\n'))
                      setCopyError('')
                    } catch {
                      setCopyError('Could not copy the conversation. Please select and copy it manually.')
                    }
                  }}>Copy conversation</button>
                </div>
                {copyError && <p className="admin-error" role="alert">{copyError}</p>}
                <div className="chat-message-list" aria-live="polite">
                  {chatMessages.map((message) => <article className={`chat-message chat-message--${message.role}`} key={message.id}><strong>{message.name}</strong><p>{message.body}</p><small>{dateLabel(message.created_at)}</small></article>)}
                </div>
                {chatError && <p className="admin-error" role="alert">{chatError}</p>}
                <form className="agent-reply-form" onSubmit={sendReply}>
                  <label htmlFor="agent-reply">Reply to {selectedChat.name}</label>
                  <textarea id="agent-reply" rows="3" maxLength={2000} value={reply} onChange={(event) => setReply(event.target.value)} required />
                  <button className="button button--dark" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send reply'}</button>
                </form>
              </div>
            ) : <p className="admin-muted">Select a conversation to reply.</p>}
          </div>
        )}
      </section>
    </main>
  )
}
