
import CategoryContent from '@/componets/category/CategoryContent'
import { Metadata } from 'next'
import { getCategoryCached } from '@/services/api/category.service'
import { Suspense } from 'react'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryCached(slug)

  if (!category) {
    return { title: 'Category not found' }
  }

  return {
    title: category.name,
    description: category.description,
  }
}

export default async function CategoryPage({ params }: PageProps) {

  return (
    <main className="mx-auto flex w-full flex-1 flex-col py-8 sm:py-12">
      <Suspense fallback={<p className="text-(--r-globalnav-color)">Loading…</p>}>
        <CategoryContent params={params} />
      </Suspense>
    </main>
  )
}