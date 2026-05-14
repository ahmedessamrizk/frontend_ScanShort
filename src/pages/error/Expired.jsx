import ErrorPage from '@/components/ui/ErrorPage'

function ExpiredSVG() {
  return (
    <svg width="200" height="170" viewBox="0 0 130 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="65" cy="48" r="26" fill="rgba(239,68,68,0.1)" stroke="rgba(239,68,68,0.4)" strokeWidth="2.5" />
      <line x1="65" y1="48" x2="65" y2="30" stroke="rgba(239,68,68,0.6)" strokeWidth="2" strokeLinecap="round" />
      <line x1="65" y1="48" x2="78" y2="55" stroke="rgba(239,68,68,0.6)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="65" cy="48" r="2.5" fill="rgba(239,68,68,0.7)" />
      <line x1="55" y1="82" x2="75" y2="92" stroke="rgba(239,68,68,0.4)" strokeWidth="2" strokeLinecap="round" />
      <line x1="75" y1="82" x2="55" y2="92" stroke="rgba(239,68,68,0.4)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="30" r="2.5" fill="rgba(239,68,68,0.15)" />
      <circle cx="112" cy="65" r="2" fill="rgba(239,68,68,0.12)" />
      <circle cx="108" cy="22" r="3" fill="rgba(239,68,68,0.1)" />
    </svg>
  )
}

export default function Expired() {
  return (
    <ErrorPage
      code="410 Expired"
      color="red"
      illustration={<ExpiredSVG />}
      title="This link has expired"
      subtitle="This short link has passed its expiry date and is no longer available."
      cta={{ label: 'Sign up to create permanent links!', to: '/signup' }}
      secondaryCta={{ label: 'Go back home', to: '/' }}
    />
  )
}
