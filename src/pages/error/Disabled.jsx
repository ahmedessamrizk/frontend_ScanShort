import ErrorPage from '@/components/ui/ErrorPage'

function DisabledSVG() {
  return (
    <svg width="200" height="170" viewBox="0 0 130 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M65 15 L90 25 L90 50 C90 65 78 75 65 82 C52 75 40 65 40 50 L40 25 Z" fill="rgba(234,179,8,0.1)" stroke="rgba(234,179,8,0.4)" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="56" y="47" width="18" height="14" rx="2" fill="rgba(234,179,8,0.2)" stroke="rgba(234,179,8,0.5)" strokeWidth="1.5" />
      <path d="M59 47 L59 43 C59 39.5 71 39.5 71 43 L71 47" fill="none" stroke="rgba(234,179,8,0.5)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="65" cy="54" r="2" fill="rgba(234,179,8,0.6)" />
      <circle cx="20" cy="25" r="2.5" fill="rgba(234,179,8,0.15)" />
      <circle cx="110" cy="70" r="2" fill="rgba(234,179,8,0.12)" />
      <circle cx="105" cy="20" r="3" fill="rgba(234,179,8,0.1)" />
      <circle cx="25" cy="75" r="2" fill="rgba(234,179,8,0.1)" />
    </svg>
  )
}

export default function Disabled() {
  return (
    <ErrorPage
      code="403 Disabled"
      color="amber"
      illustration={<DisabledSVG />}
      title="This link has been disabled"
      subtitle="The owner of this link has disabled it. It's no longer accessible."
      cta={{ label: 'Shorten your own URL', to: '/' }}
      secondaryCta={{ label: 'Go back home', to: '/' }}
    />
  )
}
