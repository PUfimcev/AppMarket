import Link from 'next/link'
import CategoryImage from '@/components/category/CategoryImage'
import type { CategoryChild } from '@/services/api/category.service'

export type CategoryChildProps = {
  item: Pick<CategoryChild, 'slug' | 'name' | 'new_text' | 'description' | 'images'>
}

export default function CategoryChildCard({ item }: CategoryChildProps) {
  if (!item) {
    return null
  }

  const { slug, name, new_text, description, images } = item
  const heroImage = images?.[0]?.path

  return (
    <article className="flex h-full min-h-[420px] min-w-0 flex-col">
      <Link
        href={`/${slug}`}
        className="relative z-0 block shrink-0 origin-center overflow-visible rounded-2xl outline-offset-4 transition-transform duration-1000 min-[836px]:hover:z-10 min-[836px]:hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3]"
        transitionTypes={['nav-forward']}
        aria-label={`View ${name}`}
      >
        {heroImage ? (
          <CategoryImage path={heroImage} alt={name} size="card" />
        ) : (
          <div
            className="min-h-70 w-full rounded-2xl bg-[#f5f5f7] sm:min-h-80 md:min-h-90 dark:bg-zinc-800"
            aria-hidden
          />
        )}
      </Link>

      <div className="flex min-h-[200px] flex-1 flex-col items-center px-4 pb-5 pt-4 text-center">
        <p className="m-0 text-[15px] font-semibold leading-snug tracking-tight text-[color:var(--r-globalnav-color-hover)] sm:text-[17px]">
          {name}
        </p>
        {new_text ? (
          <p className="m-0 mt-1 text-xs font-medium text-[#bf4800]">{new_text}</p>
        ) : (
          <p className="m-0 mt-1 h-[16px]" aria-hidden />
        )}
        {description && (
          <p className="m-0 mt-2 line-clamp-3 min-h-[3.9em] text-xs leading-relaxed text-[color:var(--r-globalnav-color-secondary)] sm:min-h-[4.2em] sm:text-[13px]">
            {description}
          </p>
        )}
        {!description && <p className="m-0 mt-2 min-h-[3.9em] sm:min-h-[4.2em]" aria-hidden />}

        <Link
          href={`/${slug}`}
          className="mt-auto inline-flex min-w-[8.5rem] items-center justify-center rounded-full bg-[#0071e3] px-6 py-2 text-sm font-normal text-white transition-colors min-[836px]:hover:bg-[#0077ed] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
          transitionTypes={['nav-forward']}
        >
          Learn more
        </Link>
      </div>
    </article>
  )
}