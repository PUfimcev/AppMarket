import Link from 'next/link'
import { use } from 'react'
import { search } from '@/services/api/search.service'
import CategoryImage from '@/components/category/CategoryImage'

type Props = {
  searchParams: Promise<{ q?: string }>
}

export default function SearchPageResults({ searchParams }: Props) {
  const { q = '' } = use(searchParams)
  const hits = use(search(q))

  if (!q.trim()) {
    return (
      <p className="px-4 text-[color:var(--r-globalnav-color-secondary)] opacity-80 sm:px-6">
        Enter at least 3 characters to search.
      </p>
    )
  }

  if (hits.length === 0) {
    return (
      <p className="px-4 text-[color:var(--r-globalnav-color-secondary)] sm:px-6">
        No results for &ldquo;{q}&rdquo;.
      </p>
    )
  }

  const resultsLabel =
    hits.length === 1 ? '1 result found' : `${hits.length.toLocaleString()} results found`

  return (
    <div className="mx-auto w-full max-w-[980px] px-4 sm:px-6">
      <p className="mb-5 text-[13px] leading-tight text-[#6e6e73] dark:text-[#98989d]">
        {resultsLabel}
      </p>
      <ul className="flex flex-col gap-1">
        {hits.map((hit) => (
          <li
            key={hit.slug}
            className="group flex min-h-[60px] items-stretch gap-4 rounded-xl px-2 py-3 transition-colors duration-200 hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e]"
          >
            <div
              className="flex w-[60px] shrink-0 items-center justify-center self-stretch"
              aria-hidden={!hit.icon_url}
            >
              <CategoryImage path={hit.icon_url} alt="" />
            </div>
            <div className="flex min-h-0 min-w-0 flex-1 flex-col self-stretch justify-between">
              <Link
                href={`/${hit.slug}`}
              >
                <span className="text-[19px] font-semibold leading-tight tracking-[-0.022em] text-[#1d1d1f] transition-colors duration-200 group-hover:text-[#0066cc] group-hover:underline dark:text-[#f5f5f7] dark:group-hover:text-[#2997ff]">
                  {hit.name}
                </span>
              </Link>
              {hit.description && (
                <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.42859] tracking-[-0.016em] text-[#6e6e73] dark:text-[#a1a1a6]">
                  {hit.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}