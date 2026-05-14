const filters = [
  { label: 'All', value: '', style: 'bg-blue-500/15 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/30' },
  { label: 'Active', value: 'ACTIVE', style: 'bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30' },
  { label: 'Disabled', value: 'DISABLED', style: 'bg-amber-500/15 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/30' },
  { label: 'Expired', value: 'EXPIRED', style: 'bg-red-500/15 dark:bg-red-500/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/30' },
]

const inactiveStyle = 'bg-transparent text-slate-500 dark:text-white/40 border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5'

export default function UrlFilters({ status, onChange }) {
  return (
    <>
      {/* Desktop — buttons */}
      <div className="hidden sm:flex gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onChange(f.value)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer
              ${status === f.value ? f.style : inactiveStyle}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Mobile — dropdown */}
      <div className="sm:hidden">
        <select
          value={status}
          onChange={(e) => onChange(e.target.value)}
          className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
        >
          {filters.map((f) => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>
      </div>
    </>
  )
}
