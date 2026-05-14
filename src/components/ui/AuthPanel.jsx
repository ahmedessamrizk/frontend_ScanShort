export default function AuthPanel({ icon: Icon, title, subtitle, features }) {
  return (
    <div className="hidden lg:flex w-[40%] flex-col items-center justify-center gap-6 px-8
                    bg-linear-to-br from-[#1e3a8a] to-[#2563eb]
                    dark:from-[#0a0f1e] dark:to-[#1e3a8a]">

      {/* Icon */}
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
        <Icon className="h-6 w-6 text-white" />
      </div>

      {/* Tagline */}
      <div className="text-center">
        <p className="text-base font-medium text-white">{title}</p>
        <p className="mt-1 text-sm text-white/60">{subtitle}</p>
      </div>

      {/* Features */}
      <div className="flex w-full flex-col gap-2">
        {features.map(({ icon: FeatureIcon, label }) => (
          <div key={label} className="flex items-center gap-3 rounded-lg px-4 py-2.5 bg-white/10 hover:bg-white/20 transition-colors cursor-default">
            <FeatureIcon className="h-4 w-4 text-white/80 shrink-0" />
            <span className="text-sm text-white/80">{label}</span>
          </div>
        ))}
      </div>

    </div>
  )
}
