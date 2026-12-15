'use client'

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import HeaderSearchField from '@/components/search/HeaderSearchField'
import HeaderSearchResult from '@/components/search/HeaderSearchResult'

const FLYOUT_MS = 500

const flyoutMotion = (isOut: boolean): React.CSSProperties => ({
  animation: isOut
    ? `globalnav-flyout-link-out ${FLYOUT_MS}ms ease both`
    : `globalnav-flyout-link-in ${FLYOUT_MS}ms ease both`,
})

export default function HeaderSearchButton() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [isOut, setIsOut] = useState(false)
  const [query, setQuery] = useState('')

  const closeFlyout = useCallback(() => {
    if (isOut) {
      return
    }
    setIsOut(true)
    window.setTimeout(() => {
      setSearchOpen(false)
      setIsOut(false)
      setQuery('')
    }, FLYOUT_MS)
  }, [isOut])

  const toggleSearch = useCallback(() => {
    if (searchOpen) {
      closeFlyout()
      return
    }
    setSearchOpen(true)
    setIsOut(false)
  }, [searchOpen, closeFlyout])

  return (
    <>
      <div
        className="inline-flex h-(--r-globalnav-height) shrink-0 items-center px-3 text-[color:var(--r-globalnav-color)] hover:text-[color:var(--r-globalnav-color-hover)] min-[833px]:cursor-pointer ms-auto min-[833px]:ms-3"
        aria-label="Header Search"
        onClick={toggleSearch}
      >
        <MagnifyingGlassIcon className="block h-[15px] w-[15px] shrink-0" />
      </div>

      {searchOpen &&
        createPortal(
          <>
            <div
              className="globalnav-flyout-scrim fixed inset-x-0 bottom-0 top-(--r-globalnav-height) z-40 cursor-default border-0 bg-(--globalnav-curtain) backdrop-blur-md [-webkit-backdrop-filter:blur(12px)] [backdrop-filter:blur(12px)]"
              aria-label="Close search"
              style={flyoutMotion(isOut)}
              onClick={closeFlyout}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Search"
              className="globalnav-search-flyout pointer-events-auto fixed inset-x-0 top-(--r-globalnav-height) z-50 m-0 min-h-[min(50vh,320px)] w-full overflow-hidden bg-(--globalnav-flyout-bg) px-6 py-8 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
              style={flyoutMotion(isOut)}
              onMouseLeave={closeFlyout}
            >
              <div className="globalnav-content w-full pt-10 pb-10">
                <HeaderSearchField
                  query={query}
                  onQueryChange={setQuery}
                  isOut={isOut}
                  closeFlyout={closeFlyout}
                />
                <HeaderSearchResult query={query} />
              </div>
            </div>
          </>,
          document.body,
        )}
    </>
  )
}