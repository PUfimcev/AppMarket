'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import CategoryChildCard from '@/components/category/CategoryChildCard'
import type { CategoryChild } from '@/services/api/category.service'

type CategoryChildCarouselProps = {
  items: CategoryChild[] | undefined
}

export default function CategoryChildCarousel({ items }: CategoryChildCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    containScroll: 'trimSnaps',
    slidesToScroll: 1,
  })

  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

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
    <div className="embla">
      <div className="embla__viewport w-full overflow-hidden px-[10px] pt-[10px]" ref={emblaRef}>
        <ul className="embla__container m-0 flex touch-pan-y list-none items-stretch gap-6 p-0">
          {items?.map((child, index) => (
            <li
              key={child.slug ?? index}
              className="embla__slide box-border min-w-0 shrink-0 grow-0 basis-[86%] overflow-visible md:basis-[62%] lg:basis-[31%]"
            >
              <CategoryChildCard item={child} />
            </li>
          ))}
        </ul>
      </div>
      <div
        className="mt-8 flex items-center justify-end gap-3"
        role="group"
        aria-label="Scroll subcategories"
      >
        <button
          type="button"
          disabled={!canScrollPrev}
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Previous subcategories"
          className="embla__prev inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors disabled:cursor-default disabled:bg-[#f5f5f7] disabled:text-[#d2d2d7] enabled:bg-[#e8e8ed] enabled:text-[#1d1d1f] enabled:hover:bg-[#dcdce2] min-[836px]:enabled:hover:bg-[#dcdce2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] md:cursor-pointer"
        >
          <ChevronLeftIcon className="h-4 w-4 stroke-[2.5]" aria-hidden />
        </button>
        <button
          type="button"
          disabled={!canScrollNext}
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Next subcategories"
          className="embla__next inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors disabled:cursor-default disabled:bg-[#f5f5f7] disabled:text-[#d2d2d7] enabled:bg-[#e8e8ed] enabled:text-[#1d1d1f] enabled:hover:bg-[#dcdce2] min-[836px]:enabled:hover:bg-[#dcdce2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] md:cursor-pointer"
        >
          <ChevronRightIcon className="h-4 w-4 stroke-[2.5]" aria-hidden />
        </button>
      </div>
    </div>
  )
}