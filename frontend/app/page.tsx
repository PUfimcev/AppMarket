import HomeCategoriesSection from '@/components/home/HomeCategoriesSection'
import { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'Home | AppMarket',
  description: 'Browse categories on AppMarket',
}

export default function HomePage() {
  return (
    <main className="home-page flex w-full flex-1 flex-col pb-12">
      <Suspense
        fallback={
          <p className="px-4 py-10 text-center text-[15px] text-[#6e6e73]">Loading categories…</p>
        }
      >
        <HomeCategoriesSection />
      </Suspense>
    </main>
  )
}