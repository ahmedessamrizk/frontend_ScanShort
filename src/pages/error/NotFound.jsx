import ErrorPage from '@/components/ui/ErrorPage'

function NotFoundSVG() {
  return (
    <svg width="200" height="170" viewBox="0 0 130 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="55" cy="45" r="22" fill="rgba(37,99,235,0.1)" stroke="rgba(96,165,250,0.4)" strokeWidth="2.5" />
      <line x1="71" y1="62" x2="88" y2="80" stroke="rgba(96,165,250,0.4)" strokeWidth="3" strokeLinecap="round" />
      <text x="48" y="52" fontSize="18" fill="rgba(96,165,250,0.5)" fontWeight="700">?</text>
      <rect x="8" y="20" width="20" height="12" rx="6" fill="rgba(37,99,235,0.1)" stroke="rgba(96,165,250,0.3)" strokeWidth="1.5" />
      <rect x="102" y="68" width="20" height="12" rx="6" fill="rgba(37,99,235,0.1)" stroke="rgba(96,165,250,0.3)" strokeWidth="1.5" />
      <circle cx="15" cy="75" r="2.5" fill="rgba(96,165,250,0.15)" />
      <circle cx="115" cy="20" r="2" fill="rgba(96,165,250,0.12)" />
      <circle cx="100" cy="35" r="3" fill="rgba(96,165,250,0.1)" />
    </svg>
  )
}

export default function NotFound() {
  return (
    <ErrorPage
      code="404 Not Found"
      color="blue"
      illustration={<NotFoundSVG />}
      title="Oops! This link doesn't exist"
      subtitle="The short link you're looking for doesn't exist or may have been removed."
      cta={{ label: 'Shorten your own URL', to: '/' }}
      secondaryCta={{ label: 'Go back home', to: '/' }}
    />
  )
}
