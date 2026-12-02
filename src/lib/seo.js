import { useEffect } from 'react'
import { SITE } from '../data/site'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function useSeo({ title, description, schema }) {
  useEffect(() => {
    const full = title ? `${title} | ${SITE.shortName}` : `${SITE.shortName} — ${SITE.tagline}`
    document.title = full
    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
    }
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:url', SITE.url + window.location.pathname)
    let tag
    if (schema) {
      tag = document.createElement('script')
      tag.type = 'application/ld+json'
      tag.dataset.page = '1'
      tag.text = JSON.stringify(schema)
      document.head.appendChild(tag)
    }
    return () => tag?.remove()
  }, [title, description, schema])
}
