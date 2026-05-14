export default function EmptyState({ title, subtitle, action, status }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-16 px-4">

      {/* SVG broken chain illustration */}
      <svg width="140" height="100" viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="38" width="36" height="22" rx="11" fill="rgba(37,99,235,0.1)" stroke="rgba(96,165,250,0.4)" strokeWidth="2.5" />
        <rect x="96" y="38" width="36" height="22" rx="11" fill="rgba(37,99,235,0.1)" stroke="rgba(96,165,250,0.4)" strokeWidth="2.5" />
        <line x1="44" y1="49" x2="58" y2="49" stroke="rgba(96,165,250,0.3)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="82" y1="49" x2="96" y2="49" stroke="rgba(96,165,250,0.3)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="62" y1="42" x2="66" y2="57" stroke="rgba(239,68,68,0.6)" strokeWidth="2" strokeLinecap="round" />
        <line x1="74" y1="42" x2="78" y2="57" stroke="rgba(239,68,68,0.6)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="20" r="3" fill="rgba(96,165,250,0.2)" />
        <circle cx="120" cy="15" r="2" fill="rgba(96,165,250,0.15)" />
        <circle cx="70" cy="10" r="4" fill="rgba(96,165,250,0.1)" />
        <circle cx="30" cy="82" r="2.5" fill="rgba(96,165,250,0.15)" />
        <circle cx="110" cy="80" r="3" fill="rgba(96,165,250,0.12)" />
      </svg>

      {/* Text */}
      <div className="text-center">
        <p className="text-base font-medium text-slate-700 dark:text-white/70">{title}</p>
        {subtitle && (status === "all" || status === "") && <p className="mt-1 text-sm text-slate-400 dark:text-white/35">{subtitle}</p>}
      </div>

      {/* CTA */}
      {action && (status === "all" || status === "") && (
        <button
          onClick={action.onClick}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors cursor-pointer"
        >
          {action.label}
        </button>
      )}

    </div>
  )
}
