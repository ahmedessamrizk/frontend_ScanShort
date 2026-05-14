import { Link } from 'react-router-dom'
import { Copy, Check, QrCode, LayoutDashboard } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

export default function ShortLinkResult({ shortUrl, baseUrl, status, isAuthenticated, copied, onCopy, onQrCode }) {
  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 bg-blue-100 dark:bg-white/5">

      {/* Top — URLs + badge + copy */}
      <div className="flex items-center justify-between p-3 gap-3">
        <div className="min-w-0">
          <p className="text-sm font-bold text-blue-600 dark:text-blue-400 truncate">{shortUrl}</p>
          <p className="mt-0.5 text-xs text-slate-400 dark:text-white/40 truncate">{baseUrl}</p>
        </div>
        <div className="flex sm:flex-row flex-col items-center gap-2 shrink-0">
          <Badge status={status} />
          <Button size="sm" onClick={onCopy}>
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>
      </div>

      {/* Bottom — actions */}
      <div className={`flex gap-2 border-t border-slate-200 dark:border-white/10 bg-blue-100 dark:bg-white/5 p-2 ${!isAuthenticated ? 'justify-center' : ''}`}>
        <Button variant="secondary" size="sm" onClick={onQrCode} className={`dark:bg-white/5 dark:border-white/10 dark:text-white/70 dark:hover:bg-white/10 ${isAuthenticated ? 'flex-1' : 'w-1/2'}`}>
          <QrCode className="h-3.5 w-3.5" /> QR Code
        </Button>
        {isAuthenticated && (
          <Link to="/dashboard" className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 px-3 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-500/25 transition-colors">
            <LayoutDashboard className="h-3.5 w-3.5" /> Dashboard
          </Link>
        )}
      </div>

    </div>
  )
}
