import { z } from 'zod'

const schema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  DATABASE_URL: z.url(),
  RABBLE_AWS_ACCESS_KEY_ID: z.string().min(1),
  RABBLE_AWS_SECRET_ACCESS_KEY: z.string().min(1),
  RABBLE_AWS_REGION: z.string().min(1),
  RABBLE_S3_BUCKET: z.string().min(1),
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.url(),
  RESEND_API_KEY: z.string().min(1),
  EMAIL_FROM: z.string().min(1),
  MUX_SIGNING_KEY: z.string().min(1),
  MUX_PRIVATE_KEY: z.string().min(1),
  RABBLE_IMGIX_DOMAIN: z.string().min(1),
  RABBLE_IMGIX_SECURE_TOKEN: z.string().min(1),
  MUX_TOKEN_ID: z.string().min(1),
  MUX_TOKEN_SECRET: z.string().min(1),
  MUX_WEBHOOK_SECRET: z.string().min(1),
})

const parsed = schema.safeParse(process.env)

if (!parsed.success) {
  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(parsed.error)}`,
  )
}

export const env = parsed.data
