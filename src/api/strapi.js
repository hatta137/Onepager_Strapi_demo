const DEFAULT_STRAPI_URL = 'http://localhost:1337'

function getStrapiBaseUrl() {
  return import.meta.env.VITE_STRAPI_URL || DEFAULT_STRAPI_URL
}

function buildMediaUrl(strapiBaseUrl, media) {
  // Strapi v5: media is the object directly, not wrapped in data.attributes
  const url = media?.url
  if (!url) return null
  return `${strapiBaseUrl}${url}`
}

function getMaybeAttributesValue(item, key) {
  if (!item) return undefined
  if (item[key] !== undefined) return item[key]
  if (item.attributes && item.attributes[key] !== undefined) return item.attributes[key]
  return undefined
}

export function mapHomepage(strapiBaseUrl, attributes) {
  if (!attributes) return null

  return {
    heroBadgeText: attributes.heroBadgeText,
    heroTitle: attributes.heroTitle,
    heroSubtitle: attributes.heroSubtitle,
    heroCtaPrimaryText: attributes.heroCtaPrimaryText,
    heroCtaSecondaryText: attributes.heroCtaSecondaryText,
    heroImageUrl: buildMediaUrl(strapiBaseUrl, attributes.heroImage),

    aboutCards: (() => {
      const raw = attributes.aboutCards
      const items = raw?.data || raw
      if (!Array.isArray(items)) return []

      return items.map((card) => ({
        title: getMaybeAttributesValue(card, 'title'),
        text: getMaybeAttributesValue(card, 'text'),
      }))
    })(),

    testimonialQuote: attributes.testimonialQuote,
    testimonialAuthor: attributes.testimonialAuthor,

    contactTitle: attributes.contactTitle,
    contactDescription: attributes.contactDescription,
    contactPlaceholderName: attributes.contactPlaceholderName,
    contactPlaceholderEmail: attributes.contactPlaceholderEmail,
    contactPlaceholderMessage: attributes.contactPlaceholderMessage,
    contactButtonText: attributes.contactButtonText,

    footerCopyrightText: attributes.footerCopyrightText,
  }
}

export async function fetchHomepage() {
  const strapiBaseUrl = getStrapiBaseUrl()

  const url = new URL(`${strapiBaseUrl}/api/homepage`)
  url.searchParams.set('populate', '*')

  const res = await fetch(url.toString(), {
    headers: {
      Accept: 'application/json',
    },
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Strapi request failed (${res.status}): ${text}`)
  }

  const json = await res.json()
  // Strapi v5: data is not wrapped in attributes anymore
  return mapHomepage(strapiBaseUrl, json?.data)
}

