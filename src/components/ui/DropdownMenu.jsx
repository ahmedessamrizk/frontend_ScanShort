import { useEffect, useRef, useState } from 'react'
import { MoreVertical } from 'lucide-react'

export default function DropdownMenu({ items }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  // close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="relative inline-flex" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-transparent hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
      >
        <MoreVertical className="h-4 w-4 text-slate-500 dark:text-white/50" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 z-50 min-w-40 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-lg py-1">
          {items.map((item, i) => {
            if (item.divider) return <div key={i} className="my-1 h-px bg-slate-100 dark:bg-slate-700" />
            return (
              <button
                key={i}
                onClick={() => { item.onClick(); setOpen(false) }}
                className={`flex w-full items-center gap-2.5 px-3 py-2 text-sm transition-colors cursor-pointer
                  ${item.danger
                    ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10'
                    : item.success
                    ? 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                  }`}
              >
                {item.icon && <item.icon className="h-4 w-4 shrink-0" />}
                {item.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
