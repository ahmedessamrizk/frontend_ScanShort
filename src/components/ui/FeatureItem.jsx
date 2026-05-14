export default function FeatureItem({ icon: Icon, label, desc, color, iconColor, showBorder = true }) {
  return (
    <div className={`flex items-center gap-3 py-3 ${showBorder ? 'border-b border-slate-200 dark:border-white/8' : ''}`}>
      <div className={`flex h-8 w-8 items-center justify-center rounded-lg border ${color} shrink-0`}>
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-800 dark:text-white/85">{label}</p>
        <p className="md:text-sm text-[10px] text-slate-400 dark:text-white/40">{desc}</p>
      </div>
    </div>
  )
}
