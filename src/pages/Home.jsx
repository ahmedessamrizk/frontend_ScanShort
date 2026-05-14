import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Link2, QrCode, ChartBar, Clock } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { createUrl } from '@/api/urls.api'
import { getQrCodeUrl } from '@/api/qr.api'
import { useAuth } from '@/context/AuthContext'
import { handleApiError } from '@/utils/handleApiError'
import TabSwitcher from '@/components/ui/TabSwitcher'
import TabCard from '@/components/ui/TabCard'
import CardHeader from '@/components/ui/CardHeader'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import ShortLinkResult from '@/components/ui/ShortLinkResult'
import QrResult from '@/components/ui/QrResult'
import FeatureItem from '@/components/ui/FeatureItem'
import Modal from '@/components/ui/Modal'
import NewLinkForm from '@/components/ui/NewLinkForm'

const TABS = [
  { id: 'short', label: 'Short Link', icon: Link2 },
  { id: 'qr', label: 'QR Code', icon: QrCode },
]

const features = [
  { icon: Link2, label: 'Smart short links', desc: 'Custom codes, expiry dates, and instant redirects', color: 'bg-blue-100 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/25', iconColor: 'text-blue-600 dark:text-blue-400' },
  { icon: QrCode, label: 'QR code generation', desc: 'Scannable QR codes for any link, downloadable as PNG', color: 'bg-violet-100 dark:bg-violet-500/15 border-violet-200 dark:border-violet-500/25', iconColor: 'text-violet-600 dark:text-violet-400' },
  { icon: ChartBar, label: 'Analytics & tracking', desc: 'Track views per link and manage from dashboard', color: 'bg-emerald-100 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/25', iconColor: 'text-emerald-600 dark:text-emerald-400' },
  { icon: Clock, label: 'Expiry control', desc: 'Set expiry dates and disable links anytime', color: 'bg-amber-100 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/25', iconColor: 'text-amber-600 dark:text-amber-400' },
]

export default function Home() {
  const { isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState('short')
  const [result, setResult] = useState(null)
  const [qrResult, setQrResult] = useState(null)
  const [copied, setCopied] = useState(false)
  const [qrModalOpen, setQrModalOpen] = useState(false)
  const [qrModalUrl, setQrModalUrl] = useState(null)
  const [qrModalShortUrl, setQrModalShortUrl] = useState(null)

  const { register: registerQr, handleSubmit: handleQr, reset: resetQr, setError: setQrError, formState: { errors: qrErrors, isSubmitting: isGenerating } } = useForm()

  const switchTab = (tab) => { setActiveTab(tab); setResult(null); setQrResult(null) }

  const onGenerateQr = async (data) => {
    try {
      const payload = { baseUrl: data.baseUrl }
      if (isAuthenticated) {
        if (data.expiresAt) payload.expiresAt = data.expiresAt
        payload.allowDuplicate = true
      }
      const res = await createUrl(payload)
      const shortCode = res.data.shortUrl.split('/').pop()
      setQrResult({ shortUrl: res.data.shortUrl, qrUrl: getQrCodeUrl(shortCode) })
      resetQr()
      toast.success("QR code generated successfully!")
    } catch (err) {
      handleApiError(err, setQrError)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(result.shortUrl)
    setCopied(true)
    toast.success('Copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownloadQr = async () => {
    try {
      const res = await fetch(qrModalUrl)
      const blob = await res.blob()
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'qrcode.png'
      link.click()
    } catch {
      toast.error('Failed to download QR code')
    }
  }

  const handleQrCode = () => {
    const shortCode = result.shortUrl.split('/').pop()
    setQrModalUrl(getQrCodeUrl(shortCode))
    setQrModalShortUrl(result.shortUrl)
    setQrModalOpen(true)
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center md:px-6 px-3 py-10 bg-linear-to-br from-slate-100 to-blue-100 dark:from-[#0f172a] dark:to-[#1e3a8a]">
      <div className="mx-auto lg:max-w-6xl w-full flex lg:gap-16 gap-8 lg:flex-row lg:items-start items-center flex-col">

        {/* Left — Hero + features */}
        <div className="flex-1 flex flex-col gap-5">
          <div className="inline-flex items-center mx-auto text-center gap-2 rounded-full border border-blue-200 dark:border-white/20 bg-blue-50 dark:bg-white/10 px-3 py-1 text-xs text-blue-700 dark:text-white/80 w-fit">
            ⚡ Free forever — no credit card required
          </div>

          <div className="lg:text-left text-center">
            <h1 className="md:text-4xl text-3xl font-bold leading-tight text-slate-900 dark:text-white">
              Shorten links.<br />Track everything.
            </h1>
            <p className="mt-3 md:text-sm text-xs text-slate-500 dark:text-white/55 max-w-sm leading-relaxed">
              Create short links, generate QR codes, and track performance — all in one place.
            </p>
          </div>

          <div className="flex flex-col gap-0 lg:mt-2">
            {features.map((feature, i) => (
              <FeatureItem key={feature.label} {...feature} showBorder={i !== features.length - 1} />
            ))}
          </div>

          {!isAuthenticated && (
            <p className="md:text-sm text-xs text-slate-500 dark:text-white/40">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-blue-600 dark:text-white/70 hover:text-blue-700 dark:hover:text-white underline transition-colors">Login</Link>
              {' '}or{' '}
              <Link to="/signup" className="font-medium text-blue-600 dark:text-white/70 hover:text-blue-700 dark:hover:text-white underline transition-colors">Sign up free</Link>
            </p>
          )}
        </div>

        {/* Right — Tab switcher + card */}
        <div className="lg:w-125 w-full flex flex-col gap-3 max-w-125">

          <TabSwitcher tabs={TABS} activeTab={activeTab} onChange={switchTab} />

          {/* Short Link tab */}
          {activeTab === 'short' && (
            <TabCard accentColor="blue" watermark={<Link2 />}>
              <CardHeader icon={Link2} title="Shorten a long link" subtitle="Free — no account required" iconBg="blue" />

              <div className="mb-4 flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-blue-300 dark:bg-blue-500/40" />
                <div className="h-0.5 flex-1 bg-linear-to-r from-blue-300 to-blue-400 dark:from-blue-500/40 dark:to-blue-400/60" />
                <div className="h-2 w-2 rounded-full bg-blue-400 dark:bg-blue-400/50" />
                <div className="h-0.5 flex-1 bg-linear-to-r from-blue-400 to-blue-300 dark:from-blue-400/60 dark:to-blue-500/40" />
                <div className="h-2 w-2 rounded-full bg-blue-300 dark:bg-blue-500/40" />
              </div>

              <NewLinkForm onSuccess={(data) => setResult(data)} />

              {result && (
                <ShortLinkResult
                  shortUrl={result.shortUrl}
                  baseUrl={result.baseUrl}
                  status={result.status}
                  isAuthenticated={isAuthenticated}
                  copied={copied}
                  onCopy={handleCopy}
                  onQrCode={handleQrCode}
                />
              )}
            </TabCard>
          )}

          {/* QR Code tab */}
          {activeTab === 'qr' && (
            <TabCard accentColor="violet" watermark={<QrCode />}>
              <CardHeader icon={QrCode} title="Generate a QR Code" subtitle="Scannable QR for any link — free" iconBg="violet" />

              <form onSubmit={handleQr(onGenerateQr)} className="flex flex-col gap-3">
                <div className="flex flex-col gap-2">
                  <FormField type="text" placeholder="https://your-long-url.com/..." label="Long URL" className="flex-1" error={qrErrors.baseUrl?.message} {...registerQr('baseUrl', { required: 'Base URL is required' })} />
                  {isAuthenticated && (
                    <FormField type="datetime-local" label="Expires at" error={qrErrors.expiresAt?.message} {...registerQr('expiresAt')} />
                  )}
                </div>
                <Button type="submit" variant="violet" isLoading={isGenerating} loadingText="..." className="shrink-0 self-end">
                  Generate <QrCode className="h-4 w-4" />
                </Button>
              </form>

              {qrResult && <QrResult qrUrl={qrResult.qrUrl} shortUrl={qrResult.shortUrl} />}
            </TabCard>
          )}

        </div>
      </div>

      {/* QR Code Modal */}
      <Modal isOpen={qrModalOpen} onClose={() => setQrModalOpen(false)} title="QR Code">
        <div className="flex flex-col items-center gap-5">
          <img src={qrModalUrl} alt="QR Code" className="h-52 w-52 rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-2" />
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center">{qrModalShortUrl}</p>
          <div className="flex w-full gap-3">
            <Button className="flex-1" onClick={handleDownloadQr}>
              Download
            </Button>
            <Button variant="secondary" className="flex-1" onClick={() => setQrModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  )
}
