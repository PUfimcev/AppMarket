'use client'

import { useFormStatus } from 'react-dom'

export default function SignUpButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#0071e3] px-6 text-[15px] font-medium text-white transition-colors enabled:hover:bg-[#0077ed] disabled:cursor-not-allowed disabled:opacity-55 sm:cursor-pointer"
    >
      {pending ? 'Creating account…' : 'Create account'}
    </button>
  )
}