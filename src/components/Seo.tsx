import { Head } from 'vite-react-ssg'
import { SITE_NAME, absUrl } from '../config/site'

interface SeoProps {
  title: string
  description: string
  path: string
  keywords?: string
  jsonLd?: object[]
  noindex?: boolean
  /** Breadcrumb label for non-home pages */
  breadcrumb?: string
}

export default function Seo({ title, description, path, keywords, jsonLd = [], noindex, breadcrumb }: SeoProps) {
  const url = absUrl(path)
  const data = [...jsonLd]
  if (breadcrumb && path !== '/') {
    data.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
        { '@type': 'ListItem', position: 2, name: breadcrumb, item: url },
      ],
    })
  }

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content="Prateek" />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {data.map((d, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(d)}</script>
      ))}
    </Head>
  )
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function webAppJsonLd(name: string, path: string, description: string, inLanguage = 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    url: absUrl(path),
    description,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any (web browser)',
    inLanguage,
    isAccessibleForFree: true,
    author: { '@type': 'Person', name: 'Prateek' },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  }
}
