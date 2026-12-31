import { chatLimits, chatModel } from '../src/chat-config.js'
import { isMedicalQuestion, searchCatalogForChat } from '../src/data/chatSearch.js'

const COOKIE = 'divae_chat'

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...headers,
    },
  })
}

function visitorId(request) {
  const cookie = request.headers.get('cookie') || ''
  const match = cookie.match(/(?:^|;\s*)divae_chat=([a-zA-Z0-9-]{8,80})/)
  return match?.[1] || crypto.randomUUID()
}

function cookieHeader(id, request) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : ''
  return `${COOKIE}=${id}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000${secure}`
}

function clip(value, max) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

function historyFrom(body) {
  if (!Array.isArray(body?.history)) return []
  return body.history
    .filter((entry) => entry && (entry.role === 'user' || entry.role === 'assistant'))
    .map((entry) => ({
      role: entry.role,
      content: clip(entry.content, chatLimits.maxMessageLength),
    }))
    .filter((entry) => entry.content)
    .slice(-chatLimits.maxHistoryTurns)
}

function modelText(result) {
  if (!result) return ''
  if (typeof result === 'string') return result
  if (typeof result.response === 'string') return result.response
  const choice = result.choices?.[0]?.message?.content
  return typeof choice === 'string' ? choice : ''
}

function parseModelJson(text) {
  const raw = String(text || '').trim()
  const candidates = [raw]
  const fence = raw.match(/```(?:json)?\s*([\s\S]*?)```/i)
  if (fence) candidates.push(fence[1].trim())
  const start = raw.indexOf('{')
  const end = raw.lastIndexOf('}')
  if (start >= 0 && end > start) candidates.push(raw.slice(start, end + 1))

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate)
      if (parsed && typeof parsed === 'object') return parsed
    } catch {
      // Try the next candidate shape.
    }
  }
  return null
}

function allowedIds(search) {
  return new Set([...(search.products || []), ...(search.close || [])].map((product) => product.id))
}

function validIds(ids, allowed) {
  if (!Array.isArray(ids)) return []
  const seen = new Set()
  return ids
    .map((id) => String(id || '').trim())
    .filter((id) => allowed.has(id) && !seen.has(id) && seen.add(id))
    .slice(0, chatLimits.maxProductsToModel)
}

function quotaError(error) {
  const text = `${error?.message || ''} ${error?.cause || ''} ${JSON.stringify(error || {})}`
  return /3036|429|3040|daily free allocation|neurons|capacity/i.test(text)
}

function systemPrompt(search) {
  return [
    'You are the Divaé shopping assistant for a women\'s store selling cosmetics, clothing, footwear and accessories.',
    'Answer only shopping questions about products, houses, price, shade, size, colour, stock and ordering.',
    'Never give medical, skin-treatment, diagnosis or health advice.',
    'If the question is not about shopping, refuse briefly and invite a product question.',
    'Use only the catalogue records provided. Do not invent products, prices, images or stock.',
    'Return JSON only, with this shape: {"reply":"short reply","productIds":["id"]}.',
    'productIds must be chosen only from the provided records.',
    search.matched
      ? 'These records matched the visitor search. Recommend from this list only.'
      : 'Nothing matched the visitor search. Say so clearly, then suggest the close available items.',
    'Keep the reply under 60 words. Do not ask for personal details.',
  ].join(' ')
}

async function handleChat(request, env) {
  if (request.method !== 'POST') {
    return json({ error: 'method_not_allowed', fallback: 'whatsapp' }, 405)
  }

  const id = visitorId(request)
  const headers = { 'set-cookie': cookieHeader(id, request) }

  if (env.CHAT_RATE_LIMITER) {
    const { success } = await env.CHAT_RATE_LIMITER.limit({ key: id })
    if (!success) {
      return json(
        {
          error: 'rate_limited',
          reply: 'The assistant is resting for a moment. You can ask us on WhatsApp.',
          productIds: [],
          fallback: 'whatsapp',
        },
        429,
        headers,
      )
    }
  }

  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'invalid_json', fallback: 'whatsapp' }, 400, headers)
  }

  const message = clip(body?.message, chatLimits.maxMessageLength)
  if (!message) {
    return json({ error: 'empty_message', reply: 'Please type a shopping question.', productIds: [] }, 400, headers)
  }
  if (String(body?.message || '').trim().length > chatLimits.maxMessageLength) {
    return json(
      {
        error: 'message_too_long',
        reply: `Please keep your question under ${chatLimits.maxMessageLength} characters.`,
        productIds: [],
      },
      400,
      headers,
    )
  }

  if (isMedicalQuestion(message)) {
    return json(
      {
        reply:
          'I can help with products, shades, sizes and orders. I cannot give medical or skin-treatment advice.',
        productIds: [],
        matched: false,
      },
      200,
      headers,
    )
  }

  const history = historyFrom(body)
  const searchText = [message, ...history.filter((entry) => entry.role === 'user').map((entry) => entry.content)]
    .join(' ')
    .trim()
  const search = searchCatalogForChat(searchText, chatLimits.maxProductsToModel)
  const catalogue = search.matched ? search.products : search.close

  const fallbackIds = catalogue.map((product) => product.id)

  if (!env.AI) {
    return json(
      {
        error: 'assistant_unavailable',
        reply: search.matched
          ? 'The shopping assistant is unavailable just now. These catalogue pieces match your question. You can also ask us on WhatsApp.'
          : 'The shopping assistant is unavailable just now. Nothing matched that search. You can ask us on WhatsApp.',
        productIds: fallbackIds,
        matched: search.matched,
        fallback: 'whatsapp',
      },
      503,
      headers,
    )
  }

  const modelRequest = {
    messages: [
      { role: 'system', content: systemPrompt(search) },
      {
        role: 'system',
        content: `Catalogue records: ${JSON.stringify(catalogue)}`,
      },
      ...history,
      { role: 'user', content: message },
    ],
    max_tokens: chatLimits.maxReplyTokens,
    temperature: 0.2,
  }

  try {
    let result
    try {
      result = await env.AI.run(chatModel, {
        ...modelRequest,
        response_format: {
          type: 'json_schema',
          json_schema: {
            type: 'object',
            properties: {
              reply: { type: 'string' },
              productIds: { type: 'array', items: { type: 'string' } },
            },
            required: ['reply', 'productIds'],
          },
        },
      })
    } catch (formatError) {
      if (!/json mode|response_format|json_schema/i.test(String(formatError?.message || formatError))) {
        throw formatError
      }
      result = await env.AI.run(chatModel, modelRequest)
    }

    const parsed = parseModelJson(modelText(result))
    const allowed = allowedIds(search)
    let productIds = validIds(parsed?.productIds, allowed)
    if (!productIds.length) {
      productIds = (search.matched ? search.products : search.close).map((product) => product.id)
    }

    const reply = clip(
      parsed?.reply ||
        (search.matched
          ? 'Here are pieces from the collection that fit your question.'
          : 'Nothing matched that search. These available pieces are close.'),
      400,
    )

    return json(
      {
        reply,
        productIds,
        matched: search.matched,
      },
      200,
      headers,
    )
  } catch (error) {
    const limited = quotaError(error)
    return json(
      {
        error: limited ? 'quota_exceeded' : 'assistant_error',
        reply: limited
          ? search.matched
            ? 'The free assistant limit is used up for today. These catalogue pieces match your question. You can ask us on WhatsApp.'
            : 'The free assistant limit is used up for today. Nothing matched that search. You can ask us on WhatsApp.'
          : search.matched
            ? 'The shopping assistant could not answer just now. These catalogue pieces match your question. You can ask us on WhatsApp.'
            : 'The shopping assistant could not answer just now. Nothing matched that search. These available pieces are close. You can ask us on WhatsApp.',
        productIds: fallbackIds,
        matched: search.matched,
        fallback: 'whatsapp',
      },
      limited ? 429 : 502,
      headers,
    )
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/chat') {
      return handleChat(request, env)
    }
    if (env.ASSETS) return env.ASSETS.fetch(request)
    return new Response('Not found', { status: 404 })
  },
}
