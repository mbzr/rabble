import { CombinedGraphQLErrors } from '@apollo/client'

// the codes the server sends in fieldErrors. Anything else shows a general message
const ERROR_CODES = [
  'too_small',
  'too_big',
  'invalid_format',
  'invalid_value',
  'taken',
  'locked',
  'required',
  'not_found',
  'not_ready',
  'not_draft',
  'has_learners',
] as const
export type ErrorCode = (typeof ERROR_CODES)[number] | 'unexpected'

// a failed mutation becomes { field: code }. Anything else is { form: 'unexpected' }
export const toFieldErrors = (error: unknown): Record<string, ErrorCode> => {
  const sent = CombinedGraphQLErrors.is(error)
    ? error.errors[0]?.extensions?.fieldErrors
    : undefined
  if (!sent) return { form: 'unexpected' }

  return Object.fromEntries(
    Object.entries(sent).map(([field, code]) => [
      field,
      ERROR_CODES.find((known) => known === code) ?? 'unexpected',
    ]),
  )
}
