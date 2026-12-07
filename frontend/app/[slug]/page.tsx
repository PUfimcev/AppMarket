
import { Suspense } from 'react'
import CategoryContent from '@/componets/category/CategoryContent'
import { Metadata } from 'next'
import { getCategory } from '@/services/api/category.service'

type CategoryContentProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryContentProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    return { title: 'Category not found' }
  }

  return {
    title: category.name,
    description: category.description,
  }
}

export default async function CategoryPage({ params }: CategoryContentProps) {

  return (
    <main className="mx-auto flex w-full flex-1 flex-col py-8 sm:py-12">
      <Suspense fallback={<p className="text-(--r-globalnav-color)">Loading…</p>}>
        <CategoryContent params={params} />
      </Suspense>
    </main>
  )
}