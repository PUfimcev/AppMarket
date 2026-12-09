import { notFound } from 'next/navigation'
import { Category, getCategoryCached } from '@/services/api/category.service'
import CategoryChildNav from '@/componets/category/CategoryChildNav'
import CategoryChildCarousel from '@/componets/category/CategoryChildCarousel'

type Props = { params: Promise<{ slug: string }> }

export default async function CategoryContent({ params }: Props) {
  const { slug } = await params
  const category: Category | null = await getCategoryCached(slug)

  if (!category) {
    notFound()
  }

  const { name, description, children, images } = category
  const hasChildren = (children?.length ?? 0) > 0
  const heroUrl =
    !hasChildren && images?.[0]?.path?.startsWith('https://')
      ? images[0].path
      : null

  return (
    <>
      <section
        className={
          heroUrl
            ? 'relative flex min-h-[280px] w-full flex-col items-start justify-between bg-zinc-100 px-4 pb-10 pt-10 sm:min-h-[400px] sm:px-8 sm:pt-12 dark:bg-zinc-900'
            : 'w-full px-4 pb-6 pt-2'
        }
        style={
          heroUrl
            ? {
                backgroundImage: `url("${heroUrl}")`,
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '100% auto',
              }
            : undefined
        }
      >
        {heroUrl && (
          <div
            className="pointer-events-none absolute inset-0 bg-black/45"
            aria-hidden
          />
        )}

        <h1
          className={
            heroUrl
              ? 'relative z-[1] m-0 max-w-2xl text-[42px] font-bold leading-[1.08] tracking-tight text-white sm:text-[52px]'
              : 'm-0 text-[42px] font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-[52px] dark:text-zinc-100'
          }
        >
          {name}
        </h1>

        {!hasChildren && description && (
          <p
            className={
              heroUrl
                ? 'relative z-[1] m-0 max-w-md text-[24px] leading-normal text-white/90 sm:ml-auto'
                : 'mx-auto mt-8 max-w-[860px] text-[24px] leading-normal text-zinc-600 sm:ml-auto dark:text-zinc-400'
            }
          >
            {description}
          </p>
        )}
      </section>

      {hasChildren && (
        <section className="w-full" aria-labelledby="subcategories-heading">
          <CategoryChildNav items={children} />
        </section>
      )}

      {hasChildren && description && (
        <p className="mx-auto mt-8 max-w-[860px] text-[24px] leading-normal text-[color:var(--r-globalnav-color-secondary)]">
          {description}
        </p>
      )}

      {hasChildren && (
        <section className="w-full py-10" aria-labelledby="subcategories-cards">
          <h2 id="subcategories-cards" className="sr-only">
            Subcategory products
          </h2>
          <CategoryChildCarousel items={children} />
        </section>
      )}
    </>
  )
}