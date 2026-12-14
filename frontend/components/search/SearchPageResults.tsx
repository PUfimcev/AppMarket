import Link from 'next/link'
import { search } from '@/services/api/search.service'

type Props = {
  query: string
}

export default async function SearchPageResults({ query }: Props) {
  const hits = await search(query)

  if (!query.trim()) {
    return (
      <p className="px-4 text-[color:var(--r-globalnav-color-secondary)]">
        Enter a search term in the address bar, for example{' '}
        <code className="text-sm">/search?q=mac</code>.
      </p>
    )
  }

  if (hits.length === 0) {
    return (
      <p className="px-4 text-[color:var(--r-globalnav-color-secondary)]">
        No results for &ldquo;{query}&rdquo;.
      </p>
    )
  }

  return (
    <ul className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-4">
      {hits.map((hit) => (
        <li key={hit.slug}>
          <Link
            href={`/${hit.slug}`}
            className="block rounded-lg px-3 py-2 text-lg text-[color:var(--r-globalnav-color)] hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            {hit.name}
          </Link>
        </li>
      ))}
    </ul>
  )
}