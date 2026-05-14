export default function TabSwitcher({ tabs, activeTab, onChange }) {
  return (
    <div className="flex justify-center">
      <div className="flex rounded-xl p-1 gap-1 dark:bg-white/10 bg-blue-200">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex items-center justify-center gap-2 rounded-lg px-5 py-2 text-sm font-medium transition-all cursor-pointer
            ${activeTab === id
                ? 'bg-white dark:bg-white/15 text-slate-900 dark:text-white border border-slate-200 dark:border-white/20 shadow-sm'
                : 'text-slate-500 dark:text-white/50 hover:text-slate-700 dark:hover:text-white/80'}`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
