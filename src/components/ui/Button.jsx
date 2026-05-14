const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60',
  secondary: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700',
  destructive: 'bg-red-500 text-white hover:opacity-80',
  ghost: 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800',
  violet: 'bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-60',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
  icon: 'p-2',
}

export default function Button({ children, variant = 'primary', size = 'md', className = '', isLoading = false, loadingText, ...props }) {
  return (
    <button
      disabled={isLoading || props.disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all cursor-pointer disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
          {loadingText || 'Loading...'}
        </>
      ) : children}
    </button>
  )
}
