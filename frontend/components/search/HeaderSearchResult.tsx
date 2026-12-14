'use client'

import useDebounce from '@/Hook/useDebounce'
import { getSuggestedSearchData, SearchHit } from '@/services/api/search.service'
import { useEffect, useState, useTransition } from 'react'

const FLYOUT_MS = 500
export default function HeaderSearchResult({
  query,
}: {
  query: string
}) {

  const [hits, setHits] = useState<SearchHit[]>([])
  const [isPending, startTransition] = useTransition()
  const debouncedQuery = useDebounce(query, 300)

  useEffect(() => {
    let cancelled = false

    async function load() {
      const data: SearchHit[] = await getSuggestedSearchData(debouncedQuery)
      if (!cancelled) {
        startTransition(() => setHits(data))
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [debouncedQuery])

  return (
    <div className="mt-8 px-0.5">
      <ul className="mt-3 flex list-none flex-col gap-0.5 p-0">
        {hits.length === 0 && (
          <li>
            <span className="block py-1.5 text-[17px] font-semibold leading-[1.47] tracking-[-0.022em] text-[color:var(--r-globalnav-color-secondary)] opacity-40">
              No results
            </span>
          </li>
        )}

        {isPending && (
          <li>
            <span className="block py-1.5 text-[17px] font-semibold leading-[1.47] tracking-[-0.022em] text-[color:var(--r-globalnav-color-secondary)] opacity-40">
              Searching...
            </span>
          </li>
        )}

        {hits.map((hit, index) => (
          <li key={hit.slug}>
            <a
              href={`/${hit.slug}`}
              className="block py-1.5 text-[17px] font-semibold leading-[1.47] tracking-[-0.022em] text-[color:var(--r-globalnav-color-secondary)] no-underline transition-colors duration-200 hover:text-[color:var(--r-globalnav-color-hover)]"
              style={{
                animation: `globalnav-flyout-link-in ${FLYOUT_MS}ms ease ${70 + index * 70}ms both`,
              }}
            >
              {hit.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}