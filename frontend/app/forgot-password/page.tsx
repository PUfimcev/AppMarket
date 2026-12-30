import { Metadata } from 'next'
import LoginPanel from '@/components/auth/LoginlPanel'

export const metadata: Metadata = {
  title: 'Forgot password | AppMarket',
  description: 'Forgot password on AppMarket',
}


export default function ForgotPasswordPage() {

  return (
    <main className="mx-auto flex min-h-[calc(100dvh-var(--r-globalnav-height))] w-full max-w-[980px] flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
      {/*<LoginPanel  />*/}
      Forget password
    </main>
  )
}