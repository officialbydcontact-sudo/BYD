/**
 * Change this to your country for the eligibility question.
 */
export const ELIGIBILITY_COUNTRY = 'your country'

/**
 * Formsubmit.co – FREE, no account needed, no CORS (uses form POST to iframe).
 * Set this to the email where you want to receive submissions.
 * First submission will send an activation email to this address.
 * Or set VITE_FORMSUBMIT_EMAIL in .env
 */
export const FORMSUBMIT_EMAIL =
  import.meta.env.VITE_FORMSUBMIT_EMAIL || ''
