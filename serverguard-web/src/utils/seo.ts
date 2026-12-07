const SITE_URL = 'https://server-guard.vercel.app'
const DEFAULT_DESCRIPTION =
  'Learn Linux security, server hardening, auditing, and practical defensive skills through structured lessons and labs.'

function setMeta(selector: string, value: string) {
  let element = document.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    if (selector.startsWith('meta[name=')) element.setAttribute('name', selector.match(/name="([^"]+)"/)?.[1] || '')
    if (selector.startsWith('meta[property=')) element.setAttribute('property', selector.match(/property="([^"]+)"/)?.[1] || '')
    document.head.appendChild(element)
  }
  element.setAttribute('content', value)
}

export function setPageSeo(options: {
  title: string
  description?: string
  path: string
  noindex?: boolean
  type?: 'website' | 'article'
}) {
  const title = `${options.title} | ServerGuard`
  const description = options.description || DEFAULT_DESCRIPTION
  const url = `${SITE_URL}${options.path || '/'}`

  document.title = title
  setMeta('meta[name="description"]', description)
  setMeta('meta[name="robots"]', options.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')

  setMeta('meta[property="og:title"]', title)
  setMeta('meta[property="og:description"]', description)
  setMeta('meta[property="og:url"]', url)
  setMeta('meta[property="og:type"]', options.type || 'website')
  setMeta('meta[name="twitter:title"]', title)
  setMeta('meta[name="twitter:description"]', description)

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url
}
