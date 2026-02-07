/**
 * Change this to your country for the eligibility question.
 */
export const ELIGIBILITY_COUNTRY = 'your country'

/**
 * Netlify Forms – use when deployed on Netlify. Same-origin POST, no CORS.
 * Set VITE_USE_NETLIFY_FORMS=true in Netlify env. Enable email in Netlify → Forms → Form notifications.
 */
export const USE_NETLIFY_FORMS =
  import.meta.env.VITE_USE_NETLIFY_FORMS === 'true'

/**
 * Formsubmit.co – fallback if not using Netlify Forms.
 * Set VITE_FORMSUBMIT_EMAIL in .env for Formsubmit.
 */
export const FORMSUBMIT_EMAIL =
  import.meta.env.VITE_FORMSUBMIT_EMAIL || ''
