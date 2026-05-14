import { Link } from 'react-router-dom'

const codeStyles = {
  blue: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  amber: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  red: 'bg-red-500/15 text-red-400 border border-red-500/30',
}

export default function ErrorPage({ code, color = 'blue', illustration, title, subtitle, cta, secondaryCta }) {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-linear-to-br from-slate-100 to-blue-100 dark:from-[#0f172a] dark:to-[#1e3a8a]">
      <div className="flex flex-col items-center lg:gap-6 gap-3 text-center max-w-sm">

        {/* Illustration */}
        {illustration}

        {/* Error code badge */}
        <span className={`text-xs font-medium rounded-full px-3 py-1 ${codeStyles[color]}`}>
          {code}
        </span>

        {/* Text */}
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
          <p className="text-sm text-slate-500 dark:text-white/50 leading-relaxed">{subtitle}</p>
        </div>

        {/* Primary CTA */}
        {cta && (
          <Link
            to={cta.to}
            className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            {cta.label}
          </Link>
        )}

        {/* Secondary CTA */}
        {secondaryCta && (
          <Link
            to={secondaryCta.to}
            className="text-xs text-slate-400 dark:text-white/40 hover:text-slate-600 dark:hover:text-white/60 underline transition-colors"
          >
            {secondaryCta.label}
          </Link>
        )}

      </div>
    </div>
  )
}
