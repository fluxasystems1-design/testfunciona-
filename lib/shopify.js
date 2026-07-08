const DEFAULT_STORE_URL = 'https://funciona-2.myshopify.com'

export function getShopifyStoreUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SHOPIFY_STORE_URL
  let base = (fromEnv || DEFAULT_STORE_URL).trim().replace(/\/$/, '')
  if (!/^https?:\/\//i.test(base)) {
    base = `https://${base.replace(/^\/+/, '')}`
  }
  return base
}

/**
 * @param {string} slugOrPath - slug (`glicinato-de-magnesio-400mg`), path (`/products/...`) o URL absoluta
 */
export function shopifyProductUrl(slugOrPath) {
  if (!slugOrPath) return getShopifyStoreUrl()
  const raw = String(slugOrPath).trim()
  if (/^https?:\/\//i.test(raw)) return raw.replace(/\/$/, '')
  const path = raw.startsWith('/products/')
    ? raw
    : `/products/${raw.replace(/^\//, '')}`
  return `${getShopifyStoreUrl()}${path}`
}

/** URLs de producción por slug (respaldo si falla env o slug). */
export const SHOPIFY_PRODUCT_URLS = {
  'glicinato-de-magnesio-400mg':
    'https://funciona-2.myshopify.com/products/glicinato-de-magnesio-400mg',
  'creatina-monohidratada-500g':
    'https://funciona-2.myshopify.com/products/creatina-monohidratada-500g',
  'omega-3-1000mg':
    'https://funciona-2.myshopify.com/products/omega-3-1000mg',
}

export function resolveShopifyProductUrl(suplemento) {
  if (!suplemento) return getShopifyStoreUrl()
  if (suplemento.url) return shopifyProductUrl(suplemento.url)
  if (suplemento.slug && SHOPIFY_PRODUCT_URLS[suplemento.slug]) {
    return SHOPIFY_PRODUCT_URLS[suplemento.slug]
  }
  return shopifyProductUrl(suplemento.slug)
}
