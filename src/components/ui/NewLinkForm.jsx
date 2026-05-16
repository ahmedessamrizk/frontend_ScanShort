import { ArrowRight } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { createUrl } from '@/api/urls.api'
import { useAuth } from '@/context/AuthContext'
import { handleApiError } from '@/utils/handleApiError'
import FormField from '@/components/ui/FormField'
import Button from '@/components/ui/Button'
import Tooltip from '@/components/ui/Tooltip'
import { Info } from 'lucide-react'
import { toast } from 'sonner'

export default function NewLinkForm({ onSuccess, submitLabel = 'Shorten' }) {
    const { isAuthenticated } = useAuth()

    const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm()

    const onSubmit = async (data) => {
        try {
            const payload = { baseUrl: data.baseUrl }
            if (isAuthenticated) {
                if (data.customCode) payload.customCode = data.customCode
                if (data.expiresAt) payload.expiresAt = new Date(data.expiresAt).toISOString()
                if (data.allowDuplicate) payload.allowDuplicate = data.allowDuplicate
            }
            const res = await createUrl(payload)
            reset()
            if (res.message === "Url is shortened before") {
                toast.warning(res.message)
            } else {
                toast.success(res.message)
            }
            onSuccess?.(res.data)
        } catch (err) {
            handleApiError(err, setError)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
            <div className="flex flex-col gap-2">
                <FormField type="text" placeholder="https://your-long-url.com/..." label="Long URL" className="flex-1" error={errors.baseUrl?.message} {...register('baseUrl', { required: 'Base URL is required' })} />

                {isAuthenticated && (
                    <div className="flex flex-col gap-3 border-t border-slate-200 dark:border-white/10 pt-3">
                        <FormField type="text" label="Custom code" placeholder="my-link (optional)" className="flex-1" error={errors.customCode?.message} {...register('customCode')} />
                        <FormField type="datetime-local" label="Expires at" error={errors.expiresAt?.message} {...register('expiresAt')} />
                        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-white/70 cursor-pointer">
                            <input type="checkbox" {...register('allowDuplicate')} className="rounded border-slate-300 dark:border-slate-600 accent-blue-600" />
                            Allow duplicate
                            <Tooltip label="Allow creating multiple short links for the same URL">
                                <Info className="h-3.5 w-3.5 text-slate-400 dark:text-white/30 cursor-help" />
                            </Tooltip>
                        </label>
                    </div>
                )}
            </div>

            <Button type="submit" isLoading={isSubmitting} loadingText="..." className="shrink-0 self-end">
                {submitLabel} <ArrowRight className="h-4 w-4" />
            </Button>
        </form>
    )
}
