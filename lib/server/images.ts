import 'server-only'
import ImgixClient from '@imgix/js-core'
import { env } from '@/env'

// signs every URL, so nobody else can request new sizes of our images
const imgix = new ImgixClient({
  domain: env.RABBLE_IMGIX_DOMAIN,
  secureURLToken: env.RABBLE_IMGIX_SECURE_TOKEN,
})

const COVER_PARAMS = { ar: '16:9', fit: 'crop', auto: 'format,compress' }
const COVER_WIDTHS = [320, 640, 960, 1280]

export const coverUrl = (key: string, width = 1280) =>
  imgix.buildURL(key, { ...COVER_PARAMS, w: width })

export const coverSrcSet = (key: string) =>
  imgix.buildSrcSet(key, COVER_PARAMS, { widths: COVER_WIDTHS })
