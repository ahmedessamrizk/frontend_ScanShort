import { Eye, Calendar, CirclePlay, CirclePause, Trash } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Tooltip from '@/components/ui/Tooltip'
import DropdownMenu from '@/components/ui/DropdownMenu'
import Button from '@/components/ui/Button'

export default function UrlListItem({ url, onView, onUpdateExpiry, onToggle, onDelete }) {
  const isActive = url.status === 'ACTIVE'
  const isDisabled = url.status === 'DISABLED'
  const isExpired = url.status === 'EXPIRED'

  const menuItems = [
    {
      label: 'Update expiry',
      icon: Calendar,
      onClick: () => onUpdateExpiry(url),
    },
    isActive && {
      label: 'Disable',
      icon: CirclePause,
      danger: true,
      onClick: () => onToggle(url),
    },
    isDisabled && {
      label: 'Enable',
      icon: CirclePlay,
      success: true,
      onClick: () => onToggle(url),
    },
    isExpired && {
      label: 'Enable',
      icon: CirclePlay,
      success: true,
      onClick: () => onToggle(url),
    },
    { divider: true },
    {
      label: 'Delete',
      icon: Trash,
      danger: true,
      onClick: () => onDelete(url),
    },
  ].filter(Boolean)

  return (
    <>
      {/* Desktop */}
      <div className="hidden sm:flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-3">
        {/* Icon */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-500/15 border border-blue-100 dark:border-blue-500/25">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400 truncate">{url.shortUrl}</p>
          <p className="text-xs text-slate-400 dark:text-white/35 truncate">{url.baseUrl}</p>
        </div>

        {/* Views */}
        <div className="flex items-center gap-1 text-xs text-slate-400 dark:text-white/35 shrink-0">
          <Eye className="h-3.5 w-3.5" />
          {url.numberOfViews}
        </div>

        {/* Badge */}
        <Badge status={url.status} />

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <Tooltip label="View details">
            <Button variant="ghost" size="icon" onClick={() => onView(url)} className="h-8 w-8 text-blue-500 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10">
              <Eye className="h-4 w-4" />
            </Button>
          </Tooltip>
          <DropdownMenu items={menuItems} />
        </div>
      </div>

      {/* Mobile — stacked card */}
      <div className="sm:hidden rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5">
        {/* Top */}
        <div className="flex items-center gap-3 px-3 py-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-500/15 border border-blue-100 dark:border-blue-500/25">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 truncate">{url.shortUrl}</p>
            <p className="text-xs text-slate-400 dark:text-white/35 truncate">{url.baseUrl}</p>
          </div>
          <Badge status={url.status} />
        </div>

        {/* Bottom */}
        <div className="flex items-center justify-between px-3 py-2 border-t border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-black/10">
          <div className="flex items-center gap-1 text-xs text-slate-400 dark:text-white/35">
            <Eye className="h-3.5 w-3.5" />
            {url.numberOfViews} views
          </div>
          <div className="flex items-center gap-1.5">
            <Button variant="ghost" size="icon" onClick={() => onView(url)} className="h-7 w-7 text-blue-500 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10">
              <Eye className="h-3.5 w-3.5" />
            </Button>
            <DropdownMenu items={menuItems} />
          </div>
        </div>
      </div>
    </>
  )
}
