import React from "react"

const accents = {
  blue: 'from-blue-600 to-blue-400',
  violet: 'from-violet-600 to-violet-400',
}

// const iconColors = {
//   blue: 'bg-blue-500/20 dark:bg-blue-500/20 border border-blue-500/30 text-blue-600 dark:text-blue-400',
//   violet: 'bg-violet-500/20 dark:bg-violet-500/20 border border-violet-500/30 text-violet-600 dark:text-violet-400',
// }

export default function TabCard({ children, accentColor = 'blue', watermark }) {
  return (
    <div className="relative md:w-full overflow-hidden rounded-2xl md:p-6 p-4 shadow-lg
                    bg-[#f8fafc] border border-slate-200
                    dark:bg-white/5 dark:border-white/10 dark:shadow-2xl ">
      {/* Top accent border */}
      <div className={`absolute left-0 right-0 top-0 h-0.5 bg-linear-to-r ${accents[accentColor]} rounded-t-2xl`} />

      {/* Watermark */}
      {watermark && (
        <div className="pointer-events-none absolute top-0 right-0.5 dark:opacity-[0.07] opacity-[0.2] text-slate-900 dark:text-white">
          {React.cloneElement(watermark, { className: 'h-20 w-20' })}
        </div>
      )}

      {children}
    </div>
  )
}
