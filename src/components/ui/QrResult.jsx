import { toast } from 'sonner'
import Button from '@/components/ui/Button'

export default function QrResult({ qrUrl, shortUrl }) {
  const handleDownloadQr = async () => {
    try {
      const res = await fetch(qrUrl)
      const blob = await res.blob()
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'qrcode.png'
      link.click()
    } catch {
      toast.error('Failed to download QR code')
    }
  }

  return (
    <div className="mt-4 flex items-center gap-4 rounded-xl border border-violet-500/20 bg-violet-500/10 p-4">
      <img src={qrUrl} alt="QR Code" className="h-20 w-20 rounded-lg border border-violet-500/20 bg-white shrink-0" />
      <div className="flex flex-col gap-2 min-w-0">
        <p className="text-sm font-medium text-violet-400 truncate">{shortUrl}</p>

        <Button className="flex w-fit items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-700 transition-colors" onClick={handleDownloadQr}>
          Download
        </Button>

      </div>
    </div>
  )
}
