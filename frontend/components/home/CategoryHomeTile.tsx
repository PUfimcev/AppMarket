import Link from 'next/link'
import CategoryImage from '@/components/category/CategoryImage'
import type { Category } from '@/services/api/category.service'

type Props = {
  category: Category
}

export default function CategoryHomeTile({ category }: Props) {
  const LIGHT_TEXT = new Set(['apple-watch'])
  const { slug, name, new_text, description, images, icon_url } = category
  const heroImage = images?.[0]?.path ?? icon_url
  const tagline =
    new_text?.trim() || (description ? description.split(/[.!?]/)[0]?.trim() : '') || null

  return (
    <article className="relative flex h-full min-h-[440px] w-full flex-1 flex-col overflow-hidden bg-transparent sm:min-h-[520px]">
      <div className="absolute inset-0" aria-hidden>
        {heroImage ? (
          <CategoryImage path={heroImage} alt="" size="fill" />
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

      <div className="pointer-events-none relative z-10 w-full  px-4 pb-8 pt-12 text-center  sm:pt-14">
        <h3
          className={`text-on-photo m-0 text-[28px] font-semibold leading-tight tracking-[-0.022em] sm:text-[40px] ${
            LIGHT_TEXT.has(slug) ? 'text-white' : 'text-[#1d1d1f]'
          }`}
        >
          {name}
        </h3>
        <p
          className={`text-on-photo m-0 mt-2 min-h-[2.75rem] max-w-xs text-[15px] leading-snug text-[#6e6e73]  sm:mx-auto sm:min-h-[3rem] sm:text-[17px] `}
        >
          {tagline ?? '\u00A0'}
        </p>
        <span className="mt-5 inline-flex min-h-9 items-center justify-center rounded-full bg-[#0071e3] px-5 text-[14px] text-white">
          Learn more
        </span>
      </div>
      <div className="min-h-[120px] flex-1" aria-hidden />
    </article>
  )
}