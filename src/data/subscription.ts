/** The account service behind sign-in and billing (hugocxl/account). */
export const ACCOUNT_API =
  import.meta.env.PUBLIC_ACCOUNT_API ?? 'https://api.hugocxl.me'

export const PLANS = {
  yearly: { price: '€29', per: 'a year' },
  monthly: { price: '€2.99', per: 'a month' }
} as const

/** Apps the subscription unlocks. Names match `PROJECT_GROUPS`. */
export const INCLUDED_APPS = [
  'Filmatte',
  'Macbox',
  'Screen Director',
  'Superroutine'
] as const
