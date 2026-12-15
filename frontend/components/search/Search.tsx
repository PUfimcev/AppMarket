'use client'

import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useEffect, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export default function Search() {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const qFromUrl = params.get('q') ?? ''
  const [query, setQuery] = useState(qFromUrl)

  useEffect(() => {
    setQuery(qFromUrl)
  }, [qFromUrl])
  function updateSearchUrl(nextQuery: string) {
    const newParams = new URLSearchParams(params.toString())
    if (nextQuery) {
      newParams.set('q', nextQuery)
    } else {
      newParams.delete('q')
    }
    router.replace(`${pathname}?${newParams.toString()}`)
  }

  function handleSearchQuery(e: React.FormEvent) {
    e.preventDefault()
    updateSearchUrl(query)
  }


  return (
    <form
      className="w-full px-4 sm:px-6 dark:border-[#424245]"
      role="search"
      onSubmit={handleSearchQuery}
      action="/search"
    >
      <div className="flex w-full items-center gap-2.5 rounded-xl border border-[#d2d2d7] bg-white px-3 py-2.5 transition-[box-shadow,border-color] duration-200 focus-within:border-[#86868b] focus-within:shadow-[0_0_0_3px_rgba(0,125,250,0.25)] dark:border-[#424245] dark:bg-[#1d1d1f] dark:focus-within:border-[#6e6e73]">
        <MagnifyingGlassIcon
          className="h-[18px] w-[18px] shrink-0 text-[#86868b] dark:text-[#98989d] sm:cursor-pointer"
          aria-hidden
          onClick={handleSearchQuery}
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
          onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 border-0 bg-transparent text-[17px] font-normal leading-snug tracking-[-0.022em] text-[#1d1d1f] outline-none placeholder:text-[#86868b] dark:text-[#f5f5f7] dark:placeholder:text-[#98989d]"
        />
        <button
          type="button"
          onClick={() => {setQuery(''); updateSearchUrl('')}}
          className="shrink-0 rounded-md p-1 text-[#86868b] transition-colors hover:bg-black/5 hover:text-[#1d1d1f] dark:hover:bg-white/10 dark:hover:text-[#f5f5f7] sm:cursor-pointer"
          aria-label="Clear search"
        >
          <XMarkIcon className="h-[18px] w-[18px]" strokeWidth={2} />
        </button>
      </div>
    </form>
  )
}
