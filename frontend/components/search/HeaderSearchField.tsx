'use client'

import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

const FLYOUT_MS = 500
const CLEAR_BUTTON_DELAY_MS = 2000

type Props = {
  query: string
  onQueryChange: (value: string) => void
  isOut: boolean
  closeFlyout: () => void
}

export default function HeaderSearchField({ query, onQueryChange, isOut, closeFlyout }: Props) {
  const [showClearButton, setShowClearButton] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (query === '') {
      setShowClearButton(false)
      return
    }

    const timer = window.setTimeout(() => setShowClearButton(true), CLEAR_BUTTON_DELAY_MS)

    return () => {
      window.clearTimeout(timer)
      setShowClearButton(false)
    }
  }, [query])

  function handleSearchQuery(e: any) {
    e.preventDefault()
    const newParams = new URLSearchParams()
    if (query) {
      newParams.set('q', query)
    } else {
      newParams.delete('q')
    }
    closeFlyout()
    router.push(`/search?${newParams.toString()}`)
  }

  return (
    <form className="flex items-center gap-3 pb-4" role="search" onSubmit={handleSearchQuery}>
      <MagnifyingGlassIcon
        className="h-5 w-5 shrink-0 text-[color:var(--r-globalnav-color)] opacity-70"
        aria-hidden
      />
      <input
        type="text"
        name="q"
        enterKeyHint="search"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        placeholder="Search AppMarket"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        className="min-w-0 flex-1 bg-transparent text-[16px] font-normal leading-tight tracking-[-0.022em] text-[color:var(--r-globalnav-color-hover)] outline-none placeholder:text-[color:var(--r-globalnav-color)] placeholder:opacity-45 sm:text-[28px]"
      />
      {showClearButton && (
        <button
          type="button"
          onClick={() => onQueryChange('')}
          className="shrink-0 rounded-md p-1.5 text-[color:var(--r-globalnav-color)] transition-colors duration-200 hover:bg-black/5 hover:text-[color:var(--r-globalnav-color-hover)] dark:hover:bg-white/10 sm:cursor-pointer"
          style={{
            animation: isOut ? undefined : `globalnav-flyout-link-in ${FLYOUT_MS}ms ease 70ms both`,
          }}
          aria-label="Empty search"
        >
          <XMarkIcon className="h-[18px] w-[18px]" strokeWidth={2} />
        </button>
      )}
    </form>
  )
}