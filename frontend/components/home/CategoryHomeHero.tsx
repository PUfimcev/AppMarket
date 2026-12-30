import Link from 'next/link'
import CategoryImage from '@/components/category/CategoryImage'
import type { Category } from '@/services/api/category.service'

type Props = {
  category: Category
  priority?: boolean
}

export default function CategoryHomeHero({ category, priority = false }: Props) {
  const { slug, name, new_text, description, images, icon_url } = category
  const heroImage = images?.[0]?.path ?? icon_url
  const tagline = description?.trim() || new_text?.trim() || 'Explore the latest collection.'

  return (
    <article className="relative flex min-h-[min(100vw,640px)] w-full flex-col overflow-hidden bg-[#f5f5f7] sm:min-h-[min(85vw,720px)]">
      <div className="absolute inset-0 z-0" aria-hidden>
        {heroImage ? (
          <CategoryImage path={heroImage} alt="" size="fill" priority={priority} />
        ) : (
          <div className="absolute inset-0 bg-[#e8e8ed]" />
        )}
      </div>

      <Link
        href={`/${slug}`}
        className="absolute inset-0 z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] sm:cursor-pointer"
        aria-label={`Browse ${name}`}
        transitionTypes={['nav-forward']}
      >
        <span className="sr-only">Learn more about {name}</span>
      </Link>

      <div className="pointer-events-none relative z-10 w-full  px-4 pb-10 pt-14 text-center text-[#1d1d1f] sm:pt-16">
        <h2 className="m-0 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[56px]">
          {name}
        </h2>
        <p className="m-0 mt-2 max-w-xl text-[19px] leading-snug text-[#6e6e73] sm:mx-auto sm:mt-3 sm:text-[21px]">
          {tagline}
        </p>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:mt-6 sm:flex-row sm:gap-4">
          <span className="inline-flex min-h-11 min-w-[10.5rem] items-center justify-center rounded-full bg-[#0071e3] px-6 text-[17px] text-white">
            Learn more
          </span>
        </div>
      </div>
      <div className="min-h-[200px] flex-1 sm:min-h-[280px]" aria-hidden />
    </article>
  )
}