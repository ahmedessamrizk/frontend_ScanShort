import { forwardRef } from 'react'

const FormField = forwardRef(function FormField({ label, error, placeholder, type = 'text', className = '', ...rest }, ref) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      )}
      <input
        ref={ref}
        type={type}
        placeholder={placeholder}
        className={`rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors
                   bg-slate-200 dark:bg-slate-800
                   text-slate-900 dark:text-slate-100
                   placeholder:text-slate-400 dark:placeholder:text-slate-500
                   ${error
            ? 'border-red-400 dark:border-red-500 focus:ring-2 focus:ring-red-400'
            : 'border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500'
          } ${className}`}
        {...rest}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
})

export default FormField
