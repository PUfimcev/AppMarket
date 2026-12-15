import { Metadata } from 'next'
import { Suspense } from 'react'
import SearchPageResults from '@/components/search/SearchPageResults'

export const metadata: Metadata = {
  title: 'Search | AppMarket',
  description: 'Search categories on AppMarket',
}

type PageProps = {
  searchParams: Promise<{ q?: string }>
}

export default function SearchPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<p className="px-4 text-(--r-globalnav-color)">Loading…</p>}>
      <SearchPageResults searchParams={searchParams} />
    </Suspense>
  )
}