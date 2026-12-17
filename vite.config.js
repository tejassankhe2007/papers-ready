import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const SOCIAL_META_MARKER = '<!-- social-meta -->'

function readTag(html, pattern, fallback) {
  const match = pattern.exec(html)
  return match ? match[1].trim() : fallback
}

/**
 * Social preview tags need an absolute image URL, but the production domain is
 * not part of this repository. When VITE_SITE_URL is set (for example in the
 * Vercel project settings) the tags become absolute; without it they stay
 * relative, so no domain is ever invented here.
 *
 * og:title and og:description are read from the page itself, so there is one
 * place to edit the title and description.
 */
function socialMetaPlugin(siteUrl) {
  const base = (siteUrl || '').trim().replace(/\/+$/, '')
  const image = base ? `${base}/og-image.png` : '/og-image.png'

  return {
    name: 'papers-ready-social-meta',
    transformIndexHtml(html) {
      const title = readTag(html, /<title>([^<]*)<\/title>/i, 'Papers Ready')
      const description = readTag(
        html,
        /<meta\s+name="description"\s+content="([^"]*)"/i,
        '',
      )
      const escape = (value) => value.replace(/"/g, '&quot;')

      const tags = [
        '<meta property="og:type" content="website" />',
        '<meta property="og:site_name" content="Papers Ready" />',
        `<meta property="og:title" content="${escape(title)}" />`,
        `<meta property="og:description" content="${escape(description)}" />`,
        `<meta property="og:image" content="${image}" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        '<meta property="og:image:alt" content="Papers Ready — get your documents ready" />',
        base ? `<meta property="og:url" content="${base}/" />` : null,
        '<meta name="twitter:card" content="summary_large_image" />',
        `<meta name="twitter:title" content="${escape(title)}" />`,
        `<meta name="twitter:description" content="${escape(description)}" />`,
        `<meta name="twitter:image" content="${image}" />`,
      ].filter(Boolean)

      return html.replace(SOCIAL_META_MARKER, tags.join('\n    '))
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), socialMetaPlugin(env.VITE_SITE_URL)],
  }
})
