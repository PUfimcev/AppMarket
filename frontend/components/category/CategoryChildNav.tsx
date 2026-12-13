'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Link from 'next/link'
import CategoryImage from '@/components/category/CategoryImage'
import type { CategoryChild } from '@/services/api/category.service'
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/20/solid'

export type CategoryChildSummary = Pick<CategoryChild, 'slug' | 'name' | 'new_text' | 'icon_url'>

type CategoryChildNavProps = {
  items: CategoryChildSummary[] | undefined
}

export default function CategoryChildNav({ items }: CategoryChildNavProps) {
  if (!items || items.length === 0) {
    return null
  }

  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    containScroll: 'trimSnaps',
    slidesToScroll: 2,
  })

  const updateButtons = useCallback(() => {
    if (!emblaApi) {
      return
    }
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) {
      return
    }
    updateButtons()
    emblaApi.on('select', updateButtons)
    emblaApi.on('reInit', updateButtons)
    return () => {
      emblaApi.off('select', updateButtons)
      emblaApi.off('reInit', updateButtons)
    }
  }, [emblaApi, updateButtons])

  return (
    <nav aria-label="Subcategories" className="embla flex items-center">
      <button
        type="button"
        onClick={() => emblaApi?.scrollPrev()}
        aria-label="Previous subcategories"
        className={`embla__prev inline-flex w-9 items-center justify-center transition-colors disabled:cursor-default disabled:bg-[#f5f5f7] disabled:text-[#d2d2d7]  enabled:hover:bg-[#dcdce2] min-[836px]:enabled:hover:bg-[#dcdce2] md:cursor-pointer ${
          canScrollPrev ? 'visible' : 'invisible pointer-events-none'
        }`}
      >
        <ArrowLeftIcon className="h-4 w-4 stroke-[2.5]" aria-hidden />
      </button>
      <div className="embla__viewport w-full overflow-hidden" ref={emblaRef}>
        <ul
          className={`embla__container m-0 flex touch-pan-y list-none items-stretch gap-6 gap-x-8 gap-y-6 p-0 sm:gap-x-10 ${
            canScrollNext ? 'justify-start' : 'justify-center'
          }`}
        >
          {items.map((child) => (
            <li
              key={child.slug}
              className="embla__slide min-w-[72px] max-w-[88px] flex-1 sm:max-w-none sm:flex-none"
            >
              <Link
                href={`/${child.slug}`}
                className="group flex flex-col items-center gap-2 no-underline outline-offset-4 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3]"
                transitionTypes={['nav-forward']}
              >
                <CategoryImage path={child.icon_url} alt="" />
                <div className="text-center">
                  <p className="m-0 text-[10px] font-normal leading-tight tracking-tight text-[color:var(--r-globalnav-color)] sm:text-xs">
                    {child.name}
                  </p>
                  {child.new_text ? (
                    <p className="m-0 mt-0.5 text-[10px] font-medium text-[#bf4800]">
                      {child.new_text}
                    </p>
                  ) : null}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => emblaApi?.scrollNext()}
        aria-label="Next subcategories"
        className={`embla__next inline-flex w-9 items-center justify-center  transition-colors disabled:cursor-default disabled:bg-[#f5f5f7] disabled:text-[#d2d2d7]  enabled:hover:bg-[#dcdce2] min-[836px]:enabled:hover:bg-[#dcdce2] md:cursor-pointer ${
          canScrollNext ? 'visible' : 'invisible pointer-events-none'
        }`}
      >
        <ArrowRightIcon className="h-4 w-4 stroke-[2.5]" aria-hidden />
      </button>
    </nav>
  )
}
