'use client'

import { useState } from 'react'
import { resendVerificationEmail, verifyEmail } from '@/services/api/auth.service'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

type VerifyEmailLinkParams = {
  id: string
  hash: string
  expires: string
  signature: string
}

export function VerifyEmailInvalidLink() {
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-5 text-center sm:text-left">
      <p className="text-[15px] leading-relaxed text-[#6e6e73] sm:text-[17px] dark:text-[#a1a1a6]">
        Invalid verification link. Open the latest message from AppMarket or request a new
        verification email.
      </p>
    </div>
  )
}

export default function VerifyEmailPanel({ id, hash, expires, signature }: VerifyEmailLinkParams) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleVerify() {
    setLoading(true)
    setError(null)

    try {
      const result = await verifyEmail(id, hash, expires, signature)
      toast.success(result.message)
      router.replace('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  async function handleResend(){
    try {
      const result =  await resendVerificationEmail()
      toast.success(result.message)
      router.replace('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  if (error) {
    return (
      <div className="flex w-full max-w-lg flex-col items-center gap-5 text-center sm:text-left">
        <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.022em] text-[#1d1d1f] sm:text-[28px] dark:text-[#f5f5f7]">
          We could not verify your email
        </h1>
        <p
          role="alert"
          className="w-full rounded-xl bg-[#fdecea] px-4 py-3 text-[14px] leading-snug text-[#611a15] sm:text-[15px] dark:bg-[#3d1f1c] dark:text-[#f5c4bf]"
        >
          {error}
        </p>
        <p className="text-[15px] leading-relaxed text-[#6e6e73] sm:text-[17px] dark:text-[#a1a1a6]">
          Verification links expire after a short time. If this one no longer works, click the button
          and we will send a fresh confirmation email to your inbox. Use the latest message
          only—the newest link replaces older ones.
        </p>
        <p className="text-[13px] leading-relaxed text-[#86868b] sm:text-[14px] dark:text-[#98989d]">
          Check spam and promotions folders if you do not see the email within a few minutes.
        </p>
        <button
          type="button"
          onClick={handleResend}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white transition-colors enabled:hover:bg-[#0077ed] disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto sm:min-w-[220px] sm:cursor-pointer"
        >
          Resend confirmation email
        </button>
      </div>
    )
  }

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-5 text-center sm:text-left">
      <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.022em] text-[#1d1d1f] sm:text-[32px] dark:text-[#f5f5f7]">
        Confirm your email
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[#6e6e73] sm:mt-4 sm:text-[17px] dark:text-[#a1a1a6]">
        You are one step away from a verified AppMarket account. Tap the button below to confirm
        this address. The link expires after a limited time for your security.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-wrap">
        <button
          type="button"
          onClick={handleVerify}
          disabled={loading}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white transition-colors enabled:hover:bg-[#0077ed] disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto sm:min-w-[220px] sm:cursor-pointer"
        >
          {loading ? 'Verifying...' : 'Verify email'}
        </button>
      </div>
    </div>
  )
}
