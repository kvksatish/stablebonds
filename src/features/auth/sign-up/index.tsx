import { SignUp as ClerkSignUp } from '@clerk/clerk-react'
import { AuthLayout } from '../auth-layout'

export function SignUp() {
  return (
    <AuthLayout>
      <div className='flex items-center justify-center'>
        <ClerkSignUp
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
