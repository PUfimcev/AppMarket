import VerifyEmailContent from '@/app/verify-email/VerifyEmailContent'
import { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'Email verification | AppMarket',
  description: 'Email verification on AppMarket',
}

type PageProps = {
  searchParams: Promise<{
    id?: string
    hash?: string
    expires?: string
    signature?: string
  }>
}

export default function VerifyEmailPage({ searchParams }: PageProps) {
  return (
    <main className="mx-auto flex min-h-[calc(100dvh-var(--r-globalnav-height))] w-full max-w-[980px] flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
      <Suspense
        fallback={
          <p className="text-[15px] text-[#6e6e73] dark:text-[#a1a1a6]">Loading verification…</p>
        }
      >
        <VerifyEmailContent searchParams={searchParams} />
      </Suspense>
    </main>
  )
}