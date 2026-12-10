import { unwrapWebhook } from '@/lib/server/mux'
import { handleMuxEvent } from '@/lib/server/videos'

// Mux tells us when an upload becomes an asset, and when it's ready to play
export const POST = async (request: Request) => {
  // the signature covers the exact body, so read it as text, not JSON
  const event = await unwrapWebhook(
    await request.text(),
    request.headers,
  ).catch(() => null)
  if (!event) return new Response(null, { status: 400 })

  await handleMuxEvent(event)
  return new Response(null, { status: 204 })
}
