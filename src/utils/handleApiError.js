import { toast } from 'sonner'

/**
 * Handles API errors globally.
 * Maps field-level errors onto form fields if setError is provided.
 * Shows a toast for general errors.
 * @param {Error} err - axios error
 * @param {Function} setError - react-hook-form setError (optional)
 */
export const handleApiError = (err, setError) => {
  const body = err.response?.data
  if (!body) { toast.error('Something went wrong, please try again'); return }
  if (body.errors?.length && setError) {
    body.errors.forEach(({ field, issue }) => setError(field, { message: issue }))
  }
  toast.error(body.message)
}
