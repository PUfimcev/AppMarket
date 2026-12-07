import { notFound } from 'next/navigation'
import { getCategory } from '@/services/api/category.service'
import CategoryChildNav from '@/componets/category/CategoryChildNav'
import CategoryChildCarousel from '@/componets/category/CategoryChildCarousel'

type PageProps = { params: Promise<{ slug: string }> }

export default async function CategoryContent({ params }: PageProps) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const { name, description, children } = category
  const hasChildren = children && (children?.length ?? 0) > 0

  return (
    <>
      <section className="w-full px-4 pb-6 pt-2 h-[100px]">
        <h1 className="m-0 text-[42px] font-bold leading-[1.08] tracking-tight text-[color:var(--r-globalnav-color-hover)] sm:text-[52px]">
          {name}
        </h1>
      </section>

      {hasChildren && (
        <section className="w-full" aria-labelledby="subcategories-heading">
          <CategoryChildNav items={children} />
        </section>
      )}

      {description && (
        <p className="mx-auto mt-8 max-w-[860px] text-25px] font-normal text-[24px] leading-[1.4705882353] tracking-[-0.022em] text-[color:var(--r-globalnav-color-secondary)]">
          {description}
        </p>
      )}

      {hasChildren && (
        <section
          className=" w-full py-10"
          aria-labelledby="subcategories-cards"
        >
          <h2 id="subcategories-cards" className="sr-only">
            Subcategory products
          </h2>
          <CategoryChildCarousel items={children} />
        </section>
      )}
    </>
  )
}
