'use client'

import React, { Suspense, useEffect } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'

function NotificationsInner({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const notice = params.get('notice') ?? ''

  useEffect(() => {
    const newParams = new URLSearchParams(params.toString())
    if (!notice) {
      return
    }

    newParams.delete('notice')

    toast.success(notice)
    const query = newParams.toString()
    router.replace(query ? `${pathname}?${query}` : pathname)
  }, [notice])

  return <>{children}</>
}

/** View Transitions shell; internal links use transitionTypes={['nav-forward']} + vt-crossfade in globals.css. */
export default function Notifications({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={children}>
      <NotificationsInner>{children}</NotificationsInner>
    </Suspense>
  )
}