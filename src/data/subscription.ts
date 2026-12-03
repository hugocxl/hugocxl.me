import { PAID_APPS } from './products'

/** The subscription service behind sign-in and billing (hugocxl/subscription). */
export const SUBSCRIPTION_API =
  import.meta.env.PUBLIC_SUBSCRIPTION_API ?? 'https://api.hugocxl.com'

export const PLANS = {
  yearly: { price: '€29', per: 'a year' },
  monthly: { price: '€2.99', per: 'a month' }
} as const

/** €2.99 × 12 − €29. */
export const YEARLY_SAVING = '€6.88'

/** The apps the subscription unlocks, as a sentence: "A, B, C and D". */
export const INCLUDED_APPS_TEXT = (() => {
  const names = PAID_APPS.map(app => app.name)
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`
})()
