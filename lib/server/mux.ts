import 'server-only'
import Mux from '@mux/ts'
import { env } from '@/env'

const mux = new Mux({
  jwtSigningKey: env.MUX_SIGNING_KEY,
  jwtPrivateKey: env.MUX_PRIVATE_KEY,
  tokenId: env.MUX_TOKEN_ID,
  tokenSecret: env.MUX_TOKEN_SECRET,
  webhookSecret: env.MUX_WEBHOOK_SECRET,
})

export interface PlaybackTokens {
  playback: string
  thumbnail: string
  storyboard: string
}

// generates signed playback tokens for a given playback ID.
// the tokens are valid for 4 hours and can be used to access the video, thumbnail, and storyboard
export const signPlaybackTokens = async (
  playbackId: string,
): Promise<PlaybackTokens> => {
  const sign = (type: 'video' | 'thumbnail' | 'storyboard') =>
    mux.jwt.signPlaybackId(playbackId, { type, expiration: '4h' })

  const [playback, thumbnail, storyboard] = await Promise.all([
    sign('video'),
    sign('thumbnail'),
    sign('storyboard'),
  ])

  return { playback, thumbnail, storyboard }
}

// a one-time URL the browser uploads the file to. Mux turns it into a signed asset
export const createDirectUpload = async () => {
  const upload = await mux.video.uploads.create({
    cors_origin: env.BETTER_AUTH_URL,
    new_asset_settings: {
      playback_policies: ['signed'],
      video_quality: 'basic',
    },
  })
  if (!upload.url) throw new Error('Mux returned no upload url')

  return { id: upload.id, url: upload.url }
}

export type MuxEvent = Awaited<ReturnType<typeof mux.webhooks.unwrap>>

// throws unless Mux signed it with our secret in the last 5 minutes
export const unwrapWebhook = (body: string, headers: Headers) =>
  mux.webhooks.unwrap(body, headers)

// a leftover asset only costs storage, so this never fails the request
export const deleteAsset = (assetId: string) =>
  mux.video.assets.delete(assetId).catch(() => undefined)
