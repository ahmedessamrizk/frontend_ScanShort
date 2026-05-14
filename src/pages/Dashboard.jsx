import { useEffect, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search } from 'lucide-react'
import { toast } from 'sonner'
import { listUrls, disableUrl, enableUrl, deleteUrl, updateExpiration, getUrlDetails } from '@/api/urls.api'
import { handleApiError } from '@/utils/handleApiError'
import { useForm } from 'react-hook-form'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Badge from '@/components/ui/Badge'
import EmptyState from '@/components/ui/EmptyState'
import Pagination from '@/components/ui/Pagination'
import UrlFilters from '@/components/ui/UrlFilters'
import UrlListItem from '@/components/ui/UrlListItem'
import NewLinkForm from '@/components/ui/NewLinkForm'
import FormField from '@/components/ui/FormField'
import { formatDateTime, formatNumber } from '@/utils/formatters'

export default function Dashboard() {
  const queryClient = useQueryClient()

  // ── Pagination + filter state ─────────────────────────────────────────────
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('')
  const [keyword, setKeyword] = useState('')
  const [debouncedKeyword, setDebouncedKeyword] = useState('')

  // ── Modal state ───────────────────────────────────────────────────────────
  const [newLinkOpen, setNewLinkOpen] = useState(false)
  const [detailsUrl, setDetailsUrl] = useState(null)
  const [expiryUrl, setExpiryUrl] = useState(null)
  const [deleteUrl_, setDeleteUrl] = useState(null)

  // ── Fetch URLs ────────────────────────────────────────────────────────────
  const { data, isLoading } = useQuery({
    queryKey: ['urls', page, status, debouncedKeyword],
    queryFn: () => listUrls({ page, size: 7, ...(status && { status }), ...(debouncedKeyword && { keyword: debouncedKeyword }) }),
  })

  const urls = data?.data?.content || []
  const totalPages = data?.data?.totalPages || 1

  // ── Fetch URL details ─────────────────────────────────────────────────────
  const { data: detailsData, isLoading: detailsLoading } = useQuery({
    queryKey: ['url-details', detailsUrl?.id],
    queryFn: () => getUrlDetails(detailsUrl.id),
    enabled: !!detailsUrl,
  })

  const details = detailsData?.data

  // ── Invalidate URLs list ──────────────────────────────────────────────────
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['urls'] })
    queryClient.invalidateQueries({ queryKey: ['url-details'] })
  }

  // ── Disable mutation ──────────────────────────────────────────────────────
  const { mutate: disable } = useMutation({
    mutationFn: (id) => disableUrl(id),
    onSuccess: () => { toast.success('Link disabled'); invalidate() },
    onError: (err) => handleApiError(err),
  })

  // ── Enable mutation ───────────────────────────────────────────────────────
  const { mutate: enable } = useMutation({
    mutationFn: (id) => enableUrl(id),
    onSuccess: () => { toast.success('Link enabled'); invalidate() },
    onError: (err) => handleApiError(err),
  })

  // ── Delete mutation ───────────────────────────────────────────────────────
  const { mutate: deleteLink, isPending: isDeleting } = useMutation({
    mutationFn: (id) => deleteUrl(id),
    onSuccess: () => { toast.success('Link deleted'); setDeleteUrl(null); invalidate() },
    onError: (err) => handleApiError(err),
  })

  // ── Update expiry ─────────────────────────────────────────────────────────
  const { register: registerExpiry, handleSubmit: handleExpiry, reset: resetExpiry, setError: setExpiryError, formState: { errors: expiryErrors, isSubmitting: isUpdatingExpiry } } = useForm()

  const onUpdateExpiry = async (data) => {
    try {
      const result = await updateExpiration(expiryUrl.id, { expiresAt: new Date(data.expiresAt).toISOString() })
      if (result.success) {
        console.log("success expiration!");
        toast.success('Expiry date updated')
        setExpiryUrl(null)
        resetExpiry()
        invalidate()
      }
    } catch (err) {
      handleApiError(err, setExpiryError)
    }
  }

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleFilterChange = (val) => { setStatus(val); setPage(1) }
  const handleToggle = (url) => url.status === 'ACTIVE' ? disable(url.id) : enable(url.id)

  // debounce — wait 500ms after user stops typing before searching
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword)
      setPage(1)
    }, 500)
    return () => clearTimeout(timer)
  }, [keyword])


  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 bg-linear-to-br from-slate-100 to-blue-100 dark:from-[#0f172a] dark:to-[#1e3a8a]">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <Button onClick={() => setNewLinkOpen(true)} className="flex items-center gap-1.5">
            <Plus className="h-4 w-4" /> New
          </Button>
        </div>

        {/* Toolbar — search + filters */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-white/30 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by URL or short code..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-white/10
                 bg-white dark:bg-white/5
                 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-white
                 placeholder:text-slate-400 dark:placeholder:text-white/30
                 outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            />
          </div>
          <UrlFilters status={status} onChange={handleFilterChange} />
        </div>

        {/* List */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          </div>
        ) : urls.length === 0 ? (
          <EmptyState
            title="No links yet"
            subtitle="Shorten your first link and start tracking clicks"
            action={{ label: '+ Create your first link', onClick: () => setNewLinkOpen(true) }}
            status={status}
          />
        ) : (
          <div className="flex flex-col md:gap-3 gap-4">
            {urls.map((url) => (
              <UrlListItem
                key={url.id}
                url={url}
                onView={(url) => setDetailsUrl(url)}
                onUpdateExpiry={(url) => setExpiryUrl(url)}
                onToggle={handleToggle}
                onDelete={(url) => setDeleteUrl(url)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      </div>

      {/* ── New Link Modal ───────────────────────────────────────────────── */}
      <Modal isOpen={newLinkOpen} onClose={() => setNewLinkOpen(false)} title="New Link">
        <NewLinkForm onSuccess={() => { setNewLinkOpen(false); invalidate(); }} submitLabel="Create" />
      </Modal>

      {/* ── URL Details Modal ────────────────────────────────────────────── */}
      <Modal isOpen={!!detailsUrl} onClose={() => setDetailsUrl(null)} title="Link Details">
        {detailsLoading ? (
          <div className="flex justify-center py-8">
            <div className="h-6 w-6 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          </div>
        ) : details ? (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Short URL</span>
                <a href={details.shortUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline truncate max-w-xs">{details.shortUrl}</a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Original URL</span>
                <a href={details.baseUrl} target="_blank" rel="noreferrer" className="text-sm text-slate-700 dark:text-slate-300 hover:underline truncate max-w-xs">{details.baseUrl}</a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Status</span>
                <Badge status={details.status} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Total views</span>
                <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{formatNumber(details.numberOfViews)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Created at</span>
                <span className="text-sm text-slate-700 dark:text-slate-300">{formatDateTime(details.createdAt)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">Expires at</span>
                <span className="text-sm text-slate-700 dark:text-slate-300">{details.expiresAt ? formatDateTime(details.expiresAt) : 'Never'}</span>
              </div>
            </div>
            <Button variant="secondary" className="w-full mt-2" onClick={() => setDetailsUrl(null)}>Close</Button>
          </div>
        ) : null}
      </Modal>

      {/* ── Update Expiry Modal ──────────────────────────────────────────── */}
      <Modal isOpen={!!expiryUrl} onClose={() => { setExpiryUrl(null); resetExpiry() }} title="Update Expiry Date">
        <form onSubmit={handleExpiry(onUpdateExpiry)} className="flex flex-col gap-4">
          <FormField type="datetime-local" label="New expiry date" error={expiryErrors.expiresAt?.message} {...registerExpiry('expiresAt', { required: 'Expiry date is required' })} />
          <div className="flex gap-3">
            <Button className="flex-1" type="submit" isLoading={isUpdatingExpiry} loadingText="Updating...">Update</Button>
            <Button variant="secondary" className="flex-1" type="button" onClick={() => { setExpiryUrl(null); resetExpiry() }}>Cancel</Button>
          </div>
        </form>
      </Modal>

      {/* ── Delete Confirm Modal ─────────────────────────────────────────── */}
      <Modal isOpen={!!deleteUrl_} onClose={() => setDeleteUrl(null)} title="Delete Link">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Are you sure you want to delete this link? This action cannot be undone.
          </p>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-medium truncate">{deleteUrl_?.shortUrl}</p>
          <div className="flex gap-3">
            <Button variant="destructive" className="flex-1" isLoading={isDeleting} loadingText="Deleting..." onClick={() => deleteLink(deleteUrl_.id)}>Delete</Button>
            <Button variant="secondary" className="flex-1" onClick={() => setDeleteUrl(null)}>Cancel</Button>
          </div>
        </div>
      </Modal>

    </div>
  )
}
