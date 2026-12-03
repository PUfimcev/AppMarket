'use client'

import { ViewTransition } from 'react'

/** Route shell for View Transitions; links use transitionTypes={['nav-forward']}. */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return <ViewTransition>{children}</ViewTransition>
}