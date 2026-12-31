import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { chatLimits } from '../chat-config'
import { formatPrice, getProductById, productBrand } from '../data/catalog'
import { whatsappUrl } from '../lib/whatsapp'
import { IconClose } from './Icons'

const greeting = {
  role: 'assistant',
  content: 'Ask about a piece, house, shade, size, price or stock. I can help you shop the collection.',
  productIds: [],
}

function ChatProduct({ productId, onOpen }) {
  const product = getProductById(productId)
  if (!product) return null
  const brand = productBrand(product)

  return (
    <Link className="chat-product" to={`/product/${product.slug}`} onClick={onOpen}>
      <img src={product.images[0]} alt="" />
      <span>
        <strong>{product.name}</strong>
        <em>
          {brand?.name} · {formatPrice(product.price)}
          {product.inStock ? '' : ' · Out of stock'}
        </em>
      </span>
    </Link>
  )
}

export default function ChatPanel() {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  const [messages, setMessages] = useState([greeting])
  const listRef = useRef(null)
  const inputRef = useRef(null)

  const whatsappHref = useMemo(
    () => whatsappUrl('Hello Divaé, I would like help with a shopping question.'),
    [],
  )

  useEffect(() => {
    if (!open) return undefined
    inputRef.current?.focus()
    function onKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, pending, open])

  async function send(event) {
    event.preventDefault()
    const message = draft.trim()
    if (!message || pending) return
    if (message.length > chatLimits.maxMessageLength) return

    const history = messages
      .filter((entry) => entry.role === 'user' || entry.role === 'assistant')
      .slice(-chatLimits.maxHistoryTurns)
      .map((entry) => ({ role: entry.role, content: entry.content }))

    setDraft('')
    setPending(true)
    setMessages((current) => [...current, { role: 'user', content: message, productIds: [] }])

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message, history }),
      })
      const data = await response.json().catch(() => ({}))
      const fallback = !response.ok || data.fallback === 'whatsapp'
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content:
            data.reply ||
            'The shopping assistant could not answer just now. You can ask us on WhatsApp.',
          productIds: Array.isArray(data.productIds)
            ? data.productIds.filter((id) => getProductById(id))
            : [],
          fallback,
        },
      ])
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: 'The shopping assistant could not answer just now. You can ask us on WhatsApp.',
          productIds: [],
          fallback: true,
        },
      ])
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <button
        className="chat-launch"
        type="button"
        aria-expanded={open}
        aria-controls="shopping-assistant"
        onClick={() => setOpen(true)}
      >
        Ask Divaé
      </button>

      <div className={`overlay ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />

      <aside
        id="shopping-assistant"
        className={`chat-panel ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chat-title"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="panel-head">
          <div>
            <p className="eyebrow">Shopping assistant</p>
            <h2 id="chat-title">Ask Divaé</h2>
          </div>
          <button className="icon-btn" type="button" aria-label="Close assistant" onClick={() => setOpen(false)}>
            <IconClose />
          </button>
        </div>

        <p className="chat-note">
          This is an AI shopping assistant. Please do not share personal details such as your phone
          number, address or payment information.
        </p>

        <div className="chat-log" ref={listRef} aria-live="polite">
          {messages.map((entry, index) => (
            <div className={`chat-bubble ${entry.role}`} key={`${entry.role}-${index}`}>
              <p>{entry.content}</p>
              {entry.productIds?.length > 0 && (
                <div className="chat-products">
                  {entry.productIds.map((productId) => (
                    <ChatProduct key={productId} productId={productId} onOpen={() => setOpen(false)} />
                  ))}
                </div>
              )}
              {entry.fallback && (
                <a className="btn btn-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
                  Ask us on WhatsApp
                </a>
              )}
            </div>
          ))}
          {pending && <p className="chat-pending">Looking through the collection…</p>}
        </div>

        <form className="chat-form" onSubmit={send}>
          <label className="sr-only" htmlFor="chat-input">
            Shopping question
          </label>
          <input
            id="chat-input"
            ref={inputRef}
            value={draft}
            maxLength={chatLimits.maxMessageLength}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask about a piece, shade or size"
            autoComplete="off"
          />
          <button className="btn btn-primary" type="submit" disabled={pending || !draft.trim()}>
            Send
          </button>
        </form>
      </aside>
    </>
  )
}
