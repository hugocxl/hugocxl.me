// What search engines and AI assistants read: structured data, robots.txt, sitemaps and
// llms.txt. Everything is built from src/data, so it says what the pages say and no more.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { PAID_APPS, type Product, productUrl } from '../data/products'
import { CONTACT } from '../data/profile'
import { LIBRARIES, MADRID_TECH_VALLEY, OPEN_APPS } from '../data/projects'
import { AI_CRAWLERS, SITE } from '../data/site'
import { INCLUDED_APPS_TEXT, PLANS, QUESTIONS } from '../data/subscription'

type Json = Record<string, unknown>

export const ORIGIN = 'https://hugocxl.com'
export const SUBSCRIPTION_URL = `${ORIGIN}/studio/subscription/`
const PERSON_ID = `${ORIGIN}/#person`
const WEBSITE_ID = `${ORIGIN}/#website`

const email = CONTACT.find(item => item.label === 'Email')
const profiles = CONTACT.filter(item => item !== email).map(item => item.href)

/** Me, in full: only where the page is about me. Elsewhere use personRef. */
export function personLd(): Json {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.name,
    alternateName: 'hugocxl',
    url: `${ORIGIN}/`,
    description: SITE.summary,
    jobTitle: SITE.job.title,
    worksFor: {
      '@type': 'Organization',
      name: SITE.job.company,
      url: SITE.job.url
    },
    sameAs: profiles
  }
}

export const personRef: Json = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.name,
  url: `${ORIGIN}/`
}

export function websiteLd(): Json {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${ORIGIN}/`,
    name: SITE.name,
    alternateName: 'hugocxl.com',
    description: SITE.summary,
    inLanguage: 'en',
    publisher: { '@id': PERSON_ID }
  }
}

/** The trail from the home page down to this page: [name, path] pairs after Home. */
export function breadcrumbLd(trail: [name: string, path: string][]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...trail].map(
      ([name, path], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: `${ORIGIN}${path}`
      })
    )
  }
}

/** Only for questions and answers the page shows. */
export function faqLd(items: { question: string; answer: string }[]): Json {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer }
    }))
  }
}

/** "Mac · macOS 27 · Apple silicon" → what it runs on, as the page's label says it. */
export function requirements(product: Product) {
  const [device, ...rest] = product.platform.split(' · ')
  const system = rest.find(part => /^(macOS|iOS)/.test(part))
  const chip = rest.find(part => part !== system)
  return {
    device,
    operatingSystem: system ?? (device === 'iPhone' ? 'iOS' : 'macOS'),
    chip
  }
}

const amount = (price: string) => price.replace(/[^0-9.]/g, '')

/** The subscription's two plans as offers. Prices include VAT (the subscription page says so). */
function offers(): Json[] {
  const plan = (key: 'monthly' | 'yearly', unitCode: string) => ({
    '@type': 'Offer',
    name: `hugocxl.com subscription, ${PLANS[key].price} ${PLANS[key].per}`,
    description: `Includes ${INCLUDED_APPS_TEXT}.`,
    category: 'subscription',
    url: SUBSCRIPTION_URL,
    price: amount(PLANS[key].price),
    priceCurrency: 'EUR',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: amount(PLANS[key].price),
      priceCurrency: 'EUR',
      billingIncrement: 1,
      unitCode,
      valueAddedTaxIncluded: true
    },
    seller: personRef
  })
  return [plan('monthly', 'MON'), plan('yearly', 'ANN')]
}

/** One paid app, on its own subdomain. `image` and `screenshot` are absolute addresses. */
export function softwareLd(
  product: Product,
  pictures: { image: string; screenshot?: string }
): Json {
  const { operatingSystem, chip } = requirements(product)
  const url = productUrl(product)
  return {
    '@type': 'SoftwareApplication',
    '@id': `${url}#app`,
    name: product.name,
    url,
    description: `${product.lead} ${product.detail}`,
    applicationCategory: product.category,
    operatingSystem,
    ...(chip && { processorRequirements: chip }),
    ...(product.status && { creativeWorkStatus: product.status }),
    image: pictures.image,
    ...(pictures.screenshot && { screenshot: pictures.screenshot }),
    ...(product.features && {
      featureList: product.features.map(
        feature => `${feature.title}: ${feature.text}`
      )
    }),
    inLanguage: 'en',
    isAccessibleForFree: false,
    author: personRef,
    publisher: personRef,
    offers: offers()
  }
}

/** A graph of things, as the one JSON-LD block of a page. */
export function graph(things: Json[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': things
  }).replace(/</g, '\\u003c')
}

/** robots.txt for one host: everything allowed, AI crawlers named, and the host's sitemap. */
export function robotsTxt(origin: string): string {
  return [
    `# ${new URL(origin).host}: open to search engines, AI search and AI assistants, training included.`,
    'User-agent: *',
    'Allow: /',
    '',
    ...AI_CRAWLERS.map(agent => `User-agent: ${agent}`),
    'Allow: /',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    ''
  ].join('\n')
}

const root = process.cwd()

/**
 * When any of these files last changed in git, as an ISO date. The deploy checks out the whole
 * history for this. Files not committed yet count as changed now.
 */
export function lastmod(paths: string[]): string {
  try {
    const dirty = execFileSync(
      'git',
      ['status', '--porcelain', '--', ...paths],
      {
        cwd: root,
        encoding: 'utf8'
      }
    ).trim()
    const date = dirty
      ? ''
      : execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], {
          cwd: root,
          encoding: 'utf8'
        }).trim()
    if (date) return date
  } catch {
    // No git here: fall through to the build time.
  }
  return new Date().toISOString()
}

/** The files in src/data that a page's source imports, plus the page itself. */
function sources(file: string): string[] {
  const source = readFileSync(file, 'utf8')
  const imports = [...source.matchAll(/from '(\.[^']*\/data\/[^']+)'/g)]
    .map(match => `${resolve(dirname(file), match[1])}.ts`)
    .filter(existsSync)
  return [file, ...imports].map(path => relative(root, path))
}

/**
 * Every page of hugocxl.com worth indexing, found in src/pages: not the app pages (they belong to
 * their subdomains), not the pages that moved, not the 404.
 */
export function sitePages(): {
  path: string
  url: string
  lastmod: string
}[] {
  const pages = join(root, 'src/pages')
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
      entry.isDirectory()
        ? walk(join(dir, entry.name))
        : [join(dir, entry.name)]
    )
  return walk(pages)
    .filter(file => file.endsWith('.astro'))
    .filter(file => !/\[|404\.astro$/.test(relative(pages, file)))
    .filter(file => !readFileSync(file, 'utf8').includes('<Moved'))
    .map(file => {
      const name = relative(pages, file)
        .replace(/\.astro$/, '')
        .replace(/(^|\/)index$/, '')
      const path = name ? `/${name}/` : '/'
      return { path, url: `${ORIGIN}${path}`, lastmod: lastmod(sources(file)) }
    })
    .sort((a, b) => a.path.localeCompare(b.path))
}

/** When an app's page last changed: its words, its prices or its pictures. */
export function productLastmod(product: Product): string {
  return lastmod([
    'src/pages/[product].astro',
    'src/data/products.ts',
    'src/data/subscription.ts',
    `src/assets/apps/${product.id}`
  ])
}

export function sitemapXml(entries: { url: string; lastmod: string }[]) {
  const urls = entries.map(
    entry =>
      `  <url><loc>${entry.url}</loc><lastmod>${entry.lastmod}</lastmod></url>`
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

const price = `${PLANS.monthly.price} ${PLANS.monthly.per} or ${PLANS.yearly.price} ${PLANS.yearly.per}`
const statusOf = (product: Product) =>
  product.status ? ` ${product.status}` : ''

/** llms.txt for hugocxl.com (llmstxt.org): who I am, the pages, the apps and the open source. */
export function siteLlmsTxt(): string {
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.summary}`,
    '',
    `- Role: ${SITE.job.title} at ${SITE.job.company} (${SITE.job.url}).`,
    `- Studio: ${INCLUDED_APPS_TEXT} are paid apps, all in one subscription for ${price}. Tab, Snapshot and the open-source projects are free.`,
    `- ${MADRID_TECH_VALLEY.name}: ${MADRID_TECH_VALLEY.lead} ${MADRID_TECH_VALLEY.detail} Not public yet.`,
    `- Contact: ${email?.handle}. Profiles: ${profiles.join(', ')}.`,
    '',
    '## Site',
    '',
    `- [Home](${ORIGIN}/): Who I am and the three things I do: ${SITE.job.company}, the studio and ${MADRID_TECH_VALLEY.name}.`,
    `- [About](${ORIGIN}/about/): Background, experience, community and the tools I use.`,
    `- [Studio](${ORIGIN}/studio/): Everything I build outside ${SITE.job.company}: the paid apps, the free apps and the libraries.`,
    `- [Subscription](${SUBSCRIPTION_URL}): Every paid app for ${price}. Sign-in, billing and downloads.`,
    `- [Privacy](${ORIGIN}/studio/privacy/): What the subscription and the apps do with your data.`,
    `- [Terms](${ORIGIN}/studio/terms/): The terms of the subscription and the apps.`,
    '',
    '## Apps in the subscription',
    '',
    ...PAID_APPS.map(
      app =>
        `- [${app.name}](${productUrl(app)}): ${app.summary} ${app.platform.replaceAll(' · ', ', ')}.${statusOf(app)} Details for assistants: ${productUrl(app)}llms.txt`
    ),
    '',
    '## Free apps',
    '',
    ...OPEN_APPS.map(app => `- [${app.name}](${app.href}): ${app.goal}`),
    '',
    '## Libraries and tools',
    '',
    ...LIBRARIES.filter(project => project.href).map(
      project => `- [${project.name}](${project.href}): ${project.goal}`
    ),
    '',
    '## Subscription questions',
    '',
    ...QUESTIONS.map(item => `- ${item.q} ${item.a}`),
    ''
  ]
  return lines.join('\n')
}

/** llms.txt for one app's subdomain: what it is, what it needs, what it costs, who makes it. */
export function productLlmsTxt(product: Product): string {
  const url = productUrl(product)
  const { device, operatingSystem, chip } = requirements(product)
  const others = PAID_APPS.filter(app => app.id !== product.id)
  const lines = [
    `# ${product.name}`,
    '',
    `> ${product.summary} ${product.lead} ${product.detail}`,
    '',
    `- What it is: ${product.headline}`,
    `- Runs on: ${device}, ${operatingSystem}${chip ? `, ${chip}` : ''}.`,
    ...(product.status ? [`- Status: ${product.status}`] : []),
    `- Price: included in the hugocxl.com subscription, ${price}, together with ${others.map(app => app.name).join(', ')} and every app shipped later. Prices include VAT. Tab, Snapshot and the open-source projects are free.`,
    `- How to get it: subscribe at ${SUBSCRIPTION_URL} with Sign in with Apple; billing and downloads are on the same page.${product.appStore ? ' iPhone apps come from the App Store.' : ''}`,
    `- Made by: ${SITE.name} (hugocxl), ${ORIGIN}/about/. Support: ${email?.handle}.`,
    '',
    ...product.highlights.map(point => `- ${point.title}: ${point.text}`),
    '',
    ...product.sections.flatMap(section => [
      `**${section.title}.** ${section.lead}${section.detail ? ` ${section.detail}` : ''}`,
      ''
    ]),
    ...(product.features
      ? [
          'Features:',
          '',
          ...product.features.map(
            feature => `- ${feature.title}: ${feature.text}`
          ),
          ''
        ]
      : []),
    ...(product.faq
      ? [
          'Common questions:',
          '',
          ...product.faq.flatMap(item => [
            `**${item.question}** ${item.answer}`,
            ''
          ])
        ]
      : []),
    '## Pages',
    '',
    `- [${product.name}](${url}): The product page, with pictures of the app.`,
    `- [Subscription](${SUBSCRIPTION_URL}): Plans, sign-in, billing and downloads.`,
    `- [Privacy](${ORIGIN}/studio/privacy/): What the subscription and the apps do with your data.`,
    `- [Terms](${ORIGIN}/studio/terms/): Refunds, license and law.`,
    '',
    '## Optional',
    '',
    `- [Studio](${ORIGIN}/studio/): Every app and open-source project by ${SITE.name}.`,
    ...others.map(app => `- [${app.name}](${productUrl(app)}): ${app.summary}`),
    `- [hugocxl.com for assistants](${ORIGIN}/llms.txt): The same summary for the whole site.`,
    ''
  ]
  return lines.join('\n')
}
