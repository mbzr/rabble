import 'server-only'
import type { z } from 'zod'
import { ValidationError } from './errors'

// Zod issues become field errors, for example { slug: 'too_small' }
export const parseOrThrow = <T extends z.ZodType>(
  schema: T,
  input: unknown,
): z.infer<T> => {
  const parsed = schema.safeParse(input)
  if (!parsed.success) {
    throw new ValidationError(
      Object.fromEntries(
        parsed.error.issues.map((issue) => [issue.path.join('.'), issue.code]),
      ),
    )
  }
  return parsed.data
}

// postgres reports a duplicate slug as a unique violation, code 23505
export const isUniqueViolation = (error: unknown) =>
  error instanceof Error &&
  (error.cause as { code?: string } | undefined)?.code === '23505'
