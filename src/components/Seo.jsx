import { useEffect } from 'react'
import { BASE_URL, DEFAULT_OG_IMAGE } from '../seoData.js'

// Update the build-time tags rather than appending competing copies on SPA navigation.
export default function Seo({ title, description, canonical, image = DEFAULT_OG_IMAGE, type = 'website', structuredData, noindex = false }) {
  useEffect(() => {
    document.title = title
    const absolute = canonical === '/' ? BASE_URL : `${BASE_URL}${canonical || ''}`
    function tag(selector, element, attributes) {
      const matches = [...document.head.querySelectorAll(selector)]
      const node = matches.shift() || document.createElement(element)
      matches.forEach((duplicate) => duplicate.remove())
      for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value)
      if (!node.isConnected) document.head.append(node)
    }
    tag('link[rel="canonical"]', 'link', { rel: 'canonical', href: absolute })
    const values = { description, robots: noindex ? 'noindex, nofollow' : 'index, follow', 'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': description, 'twitter:image': image }
    for (const [name, content] of Object.entries(values)) tag(`meta[name="${name}"]`, 'meta', { name, content })
    const graph = { title, description, type, url: absolute, image, site_name: 'Professor Bone' }
    for (const [key, content] of Object.entries(graph)) tag(`meta[property="og:${key}"]`, 'meta', { property: `og:${key}`, content })
    let schema = document.getElementById('route-structured-data')
    if (structuredData) {
      if (!schema) {
        schema = document.createElement('script')
        schema.id = 'route-structured-data'
        schema.type = 'application/ld+json'
        document.head.append(schema)
      }
      schema.textContent = JSON.stringify(structuredData).replace(/</g, '\\u003c')
    } else schema?.remove()
  }, [title, description, canonical, image, type, structuredData, noindex])
  return null
}
