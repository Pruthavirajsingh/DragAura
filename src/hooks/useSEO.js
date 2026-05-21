import { useEffect } from 'react'

const DEFAULT_TITLE = 'DragAura — Distributed AI Infrastructure for India'
const DEFAULT_DESC  = 'DragAura builds distributed AI compute infrastructure for India, enabling low-latency AI inference at the edge across cities, industries, and institutions.'
const BASE_URL      = 'https://dragaura.com'

function setMeta(name, value, attr = 'name') {
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function setCanonical(path) {
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', `${BASE_URL}${path}`)
}

export function useSEO({ title, description, path, image }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | DragAura` : DEFAULT_TITLE
    const desc      = description || DEFAULT_DESC
    const img       = image || `${BASE_URL}/images/Dragaura%20Product%201.webp`

    document.title = fullTitle

    setMeta('description', desc)
    setMeta('og:title',       fullTitle, 'property')
    setMeta('og:description', desc,      'property')
    setMeta('og:url',         `${BASE_URL}${path || '/'}`, 'property')
    setMeta('og:image',       img,       'property')
    setMeta('twitter:title',       fullTitle)
    setMeta('twitter:description', desc)
    setMeta('twitter:image',       img)
    if (path) setCanonical(path)

    return () => {
      document.title = DEFAULT_TITLE
      setMeta('description', DEFAULT_DESC)
      setMeta('og:title',       DEFAULT_TITLE, 'property')
      setMeta('og:description', DEFAULT_DESC,  'property')
    }
  }, [title, description, path, image])
}
