import type { PageData } from 'vitepress'

const SITE_HOST = 'https://mvvmaio.github.io/Prism.SourceGenerators.Docs'
const locales = [
  { prefix: '', lang: 'en' },
  { prefix: 'zh-cn/', lang: 'zh-Hans' },
  { prefix: 'ja/', lang: 'ja' },
] as const

function contentKey(page: string): string {
  return page.replace(/^(?:zh-cn|ja)\//, '')
}

function pageUrl(page: string): string {
  const route = page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return `${SITE_HOST}/${route}`
}

export function assertCompleteTranslations(pages: string[]): void {
  const published = new Set(pages)
  const missing: string[] = []
  for (const key of new Set(pages.map(contentKey))) {
    for (const { prefix } of locales) {
      if (!published.has(prefix + key)) missing.push(prefix + key)
    }
  }
  if (missing.length) {
    throw new Error(`Missing translated pages:\n${missing.sort().join('\n')}`)
  }
}

export function injectHreflang(pageData: PageData, pages: string[]): void {
  const page = pageData.relativePath.replace(/\\/g, '/')
  if (!pages.includes(page)) return
  const key = contentKey(page)
  const head = (pageData.frontmatter.head ??= [])
  head.push(['link', { rel: 'canonical', href: pageUrl(page) }])
  for (const { prefix, lang } of locales) {
    if (pages.includes(prefix + key)) {
      head.push(['link', { rel: 'alternate', hreflang: lang, href: pageUrl(prefix + key) }])
    }
  }
  if (pages.includes(key)) {
    head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: pageUrl(key) }])
  }
}
