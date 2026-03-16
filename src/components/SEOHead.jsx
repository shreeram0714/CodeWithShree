import { Helmet } from 'react-helmet-async'

const siteName = 'CodeWithShree'
const baseUrl = 'https://codewithshree.dev'

export default function SEOHead({ title, description, image, url, type = 'website' }) {
  const fullTitle = title ? `${title} | ${siteName}` : siteName
  const canonicalUrl = url ? `${baseUrl}${url}` : baseUrl
  const socialImage = image || `${baseUrl}/og-default.png`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={socialImage} />
      <meta name="pinterest-rich-pin" content="true" />
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  )
}
