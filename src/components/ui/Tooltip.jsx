import { useState } from 'react'

export default function Tooltip({ label, children }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative inline-flex" onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
      {children}
      {visible && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none">
          <div className="bg-slate-900 dark:bg-slate-700 text-white text-xs rounded-md px-2 py-1 whitespace-nowrap">
            {label}
          </div>
          <div className="w-2 h-2 bg-slate-900 dark:bg-slate-700 rotate-45 mx-auto -mt-1" />
        </div>
      )}
    </div>
  )
}
