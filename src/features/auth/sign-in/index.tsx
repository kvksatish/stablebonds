import { SignIn as ClerkSignIn } from '@clerk/clerk-react'
import { AuthLayout } from '../auth-layout'

export function SignIn() {
  return (
    <AuthLayout>
      <div className='flex items-center justify-center'>
        <ClerkSignIn
          appearance={{
            elements: {
              rootBox: 'w-full max-w-md',
              card: 'shadow-none border-0',
            },
          }}
        />
      </div>
    </AuthLayout>
  )
}
