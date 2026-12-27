import Skeleton from '@/components/ui/Skeleton'

function HeroBlock() {
  return (
    <div className="flex min-h-[min(100vw,640px)] w-full flex-col overflow-hidden bg-[#f5f5f7] sm:min-h-[min(85vw,720px)]">
      <div className="flex w-full flex-col items-center bg-[#f5f5f7] px-4 pb-10 pt-14 sm:pt-16">
        <Skeleton className="h-10 w-48 sm:h-14 sm:w-64" />
        <Skeleton className="mt-4 h-5 w-full max-w-md sm:h-6" />
        <Skeleton className="mt-3 h-5 w-64 max-w-[80%] sm:w-80" />
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-11 w-44 rounded-full" />
          <Skeleton className="h-11 w-44 rounded-full" />
        </div>
      </div>
      <Skeleton className="mt-auto min-h-[200px] w-full flex-1 rounded-none sm:min-h-[280px]" />
    </div>
  )
}

function TileBlock() {
  return (
    <div className="flex h-full min-h-[440px] w-full flex-col overflow-hidden bg-[#f5f5f7] sm:min-h-[520px]">
      <div className="flex w-full flex-col items-center bg-[#f5f5f7] px-4 pb-8 pt-12 sm:pt-14">
        <Skeleton className="h-8 w-40 sm:h-10 sm:w-52" />
        <Skeleton className="mt-3 h-4 w-full max-w-xs" />
        <Skeleton className="mt-2 h-4 w-32" />
        <Skeleton className="mt-5 h-9 w-28 rounded-full" />
      </div>
      <Skeleton className="min-h-[120px] flex-1 rounded-none" />
    </div>
  )
}

export default function HomeCategoriesSkeleton() {
  return (
    <section
      className="flex w-full flex-col gap-2 sm:gap-3"
      aria-busy="true"
      aria-label="Loading categories"
    >
      <HeroBlock />
      <HeroBlock />
      <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2 sm:gap-3">
        {[0, 1, 2, 3].map((key) => (
          <li key={key} className="flex min-h-0 min-w-0">
            <TileBlock />
          </li>
        ))}
      </ul>
    </section>
  )
}