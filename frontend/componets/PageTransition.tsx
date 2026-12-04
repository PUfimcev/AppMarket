'use client'

import { ViewTransition } from 'react'

/** View Transitions shell; internal links use transitionTypes={['nav-forward']} + vt-crossfade in globals.css. */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return <ViewTransition>{children}</ViewTransition>
}