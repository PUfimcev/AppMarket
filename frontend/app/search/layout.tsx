import Search from '@/components/search/Search'
import { Suspense } from 'react'

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="mx-auto flex w-full flex-1 flex-col gap-6 py-8 sm:py-12">
      <Suspense fallback={<p className="px-4 text-(--r-globalnav-color)">Loading…</p>}>
        <Search />
      </Suspense>
      {children}
    </main>
  )
}
