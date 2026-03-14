import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useAuth } from '@clerk/clerk-react'
import { useEffect } from 'react'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

function ProtectedLayout() {
  const { isLoaded, isSignedIn } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      navigate({ to: '/sign-in', replace: true })
    }
  }, [isLoaded, isSignedIn, navigate])

  if (!isLoaded) {
    return (
      <div className='flex h-svh items-center justify-center'>
        <div className='animate-spin h-8 w-8 rounded-full border-4 border-primary border-t-transparent' />
      </div>
    )
  }

  if (!isSignedIn) return null

  return <AuthenticatedLayout />
}

export const Route = createFileRoute('/_authenticated')({
  component: ProtectedLayout,
})
