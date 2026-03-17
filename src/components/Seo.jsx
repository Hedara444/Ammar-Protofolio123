import React from 'react'
import { Helmet } from 'react-helmet-async'

const unique = (items) => Array.from(new Set(items.filter(Boolean)))

const normalizeKeywords = (keywords) => {
  if (!keywords) return []
  if (Array.isArray(keywords)) return keywords
  return String(keywords)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

const Seo = ({
  title,
  description,
  keywords,
  path,
}) => {
  const baseKeywords = [
    'Amamr Abdulky',
    'Ammar Abdulky',
    'General Trading',
    'Trading Sloutions',
    'Trading Solutions',
    'Shipping',
    'Satisfy Customers',
    'Ammar Abudlky corporet',
    'Ammar Abdulky corporate',
    'Global Trade',
    'Logistics',
    'Supply Chain',
    'Import Export',
    'International Trading',
  ]

  const finalTitle = title ? `${title} | Ammar Abdulky` : 'Ammar Abdulky | General Trading & Shipping'
  const finalDescription =
    description ||
    'Ammar Abdulky provides general trading, shipping, and logistics solutions focused on quality, reliability, and customer satisfaction.'

  const finalKeywords = unique([...baseKeywords, ...normalizeKeywords(keywords)]).join(', ')

  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const canonicalPath = path || (typeof window !== 'undefined' ? window.location.pathname : '/')
  const canonicalUrl = origin ? `${origin}${canonicalPath}` : undefined

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords} />
      <meta name="robots" content="index,follow" />
      <meta name="theme-color" content="#242024" />
      {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}

      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:type" content="website" />
      {canonicalUrl ? <meta property="og:url" content={canonicalUrl} /> : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
    </Helmet>
  )
}

export default Seo

