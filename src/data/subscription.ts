import { PAID_APPS } from './products'

/** The subscription service behind sign-in and billing (hugocxl/api.hugocxl.com). */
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

/** Common questions, answered on the subscription page. */
export const QUESTIONS = [
  {
    q: 'What do I get?',
    a: `${INCLUDED_APPS_TEXT}, on up to 2 Macs or iPhones at a time (all apps on one device count as one). You can swap devices any time on this page or inside any app. Apps I ship later are included at the same price.`
  },
  {
    q: 'Can I try it first?',
    a: `Start monthly for ${PLANS.monthly.price} and cancel whenever you like; every app keeps working until the month you paid for ends. Tab, Snapshot and my open-source projects are free.`
  },
  {
    q: 'Can I cancel?',
    a: 'Any time, from your subscription page or the App Store. The apps keep working until the period you paid for ends.'
  },
  {
    q: 'Do the apps need the internet?',
    a: 'Only to check your subscription. They keep working for 14 days without a connection, and the check sends nothing about how you use them.'
  }
]
