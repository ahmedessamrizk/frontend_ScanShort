import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const getPages = () => {
    const pages = []
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
      return pages
    }
    if (page <= 3) return [1, 2, 3, 4, '...', totalPages]
    if (page >= totalPages - 2) return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
    return [1, '...', page - 1, page, page + 1, '...', totalPages]
  }

  const btnBase = 'flex items-center justify-center rounded-lg border text-sm transition-colors cursor-pointer h-8 min-w-8 px-2'
  const inactive = 'border-slate-200 dark:border-white/10 bg-transparent text-slate-600 dark:text-white/50 hover:bg-slate-100 dark:hover:bg-white/10'
  const active = 'border-blue-600 bg-blue-600 text-white'
  const disabled = 'border-slate-100 dark:border-white/5 bg-transparent text-slate-300 dark:text-white/20 cursor-not-allowed'

  return (
    <div className="flex items-center justify-center gap-1.5 mt-6">

      {/* Prev */}
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className={`${btnBase} gap-1 ${page === 1 ? disabled : inactive}`}
      >
        <ChevronLeft className="h-4 w-4" />
        Prev
      </button>

      {/* Pages */}
      {getPages().map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} className="flex h-8 w-8 items-center justify-center text-slate-400 dark:text-white/30 text-sm">...</span>
        ) : (
          <button key={p} onClick={() => onChange(p)} className={`${btnBase} ${p === page ? active : inactive}`}>
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className={`${btnBase} gap-1 ${page === totalPages ? disabled : inactive}`}
      >
        Next
        <ChevronRight className="h-4 w-4" />
      </button>

    </div>
  )
}
