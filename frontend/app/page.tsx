import HomeCategoriesSection from '@/components/home/HomeCategoriesSection'
import HomeCategoriesSkeleton from '@/components/ui/HomeCategoriesSkeleton'
import { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'Home | AppMarket',
  description: 'Browse categories on AppMarket',
}

export default function HomePage() {
  return (
    <main className="home-page flex w-full flex-1 flex-col pb-12">
      <Suspense fallback={<HomeCategoriesSkeleton />}>
        <HomeCategoriesSection />
      </Suspense>
    </main>
  )
}