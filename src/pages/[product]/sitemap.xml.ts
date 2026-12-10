// Built at hugocxl.com/<app>/ and served at the root of <app>.hugocxl.com by the subdomains worker.
import type { APIRoute } from 'astro'
import { PAID_APPS, type Product, productUrl } from '../../data/products'
import { productLastmod, sitemapXml } from '../../lib/seo'

export function getStaticPaths() {
  return PAID_APPS.map(product => ({
    params: { product: product.id },
    props: { product }
  }))
}

export const GET: APIRoute = ({ props }) => {
  const product = props.product as Product
  return new Response(
    sitemapXml([{ url: productUrl(product), lastmod: productLastmod(product) }])
  )
}
