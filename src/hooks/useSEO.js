import { useEffect } from 'react'

const DEFAULT_TITLE = 'DragAura, Open-Source Defence-Tech Intelligence'
const DEFAULT_DESC  = 'DragAura is a sovereign, open-source defence-tech intelligence entity. We study, from open and declassified sources, the capabilities that shape modern conflict and how the systems behind them are engineered.'
const BASE_URL      = 'https://dragaura.com'
const DEFAULT_IMAGE = `${BASE_URL}/og-image.svg`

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
    const img       = image || DEFAULT_IMAGE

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
