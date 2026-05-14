import { Link, useNavigate } from 'react-router-dom'
import { Link2, ChartBar, QrCode, Clock } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { signup as signupApi } from '@/api/auth.api'
import AuthLayout from '@/components/ui/AuthLayout'
import AuthPanel from '@/components/ui/AuthPanel'
import FormField from '@/components/ui/FormField'
import Button from '@/components/ui/Button'

const features = [
  { icon: ChartBar, label: 'Analytics' },
  { icon: QrCode, label: 'QR codes' },
  { icon: Clock, label: 'Expiry control' },
]

export default function Signup() {
  const navigate = useNavigate()

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    try {
      await signupApi(data)
      toast.success('Account created successfully! Please login.')
      navigate('/login')
    } catch (err) {
      const body = err.response?.data
      if (!body) { toast.error('Something went wrong, please try again'); return }
      if (body.errors?.length) {
        body.errors.forEach(({ field, issue }) => setError(field, { message: issue }))
        return
      }
      toast.error(body.message)
    }
  }

  return (
    <AuthLayout>

      <AuthPanel
        icon={Link2}
        title="Join ScanShort today"
        subtitle="Create your account and start shortening links in seconds"
        features={features}
      />

      <div className="flex lg:justify-start justify-center flex-1 items-center lg:px-12 px-6 py-5 bg-slate-200 dark:bg-slate-900">
        <div className="w-full max-w-lg">

          <div className="flex items-center mb-6 gap-2 lg:text-xl text-lg font-bold text-slate-800 dark:text-slate-100">
            <Link2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            ScanShort
          </div>

          <div className="lg:mb-8 mb-4">
            <h1 className="lg:text-2xl text-lg font-semibold text-slate-900 dark:text-slate-100">Create an account</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Sign up to manage and track your links</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col lg:gap-5 gap-3">
            <FormField label="Name" type="text" placeholder="Ahmed Essam" error={errors.name?.message} {...register('name', { required: 'Name is required' })} />
            <FormField label="Email" type="email" placeholder="ahmed@gmail.com" error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
            <FormField label="Password" type="password" placeholder="••••••••" error={errors.password?.message} {...register('password', { required: 'Password is required' })} />
            <Button type="submit" className="w-full mt-1" isLoading={isSubmitting} loadingText="Creating account...">Sign Up</Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-blue-600 dark:text-blue-400 hover:underline">Login</Link>
          </p>

        </div>
      </div>

    </AuthLayout>
  )
}