import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

export default function SearchButton() {
  return (
    <button
      type="button"
      className="inline-flex h-(--r-globalnav-height) shrink-0 items-center px-3 text-[color:var(--r-globalnav-color)] hover:text-[color:var(--r-globalnav-color-hover)] min-[833px]:cursor-pointer ms-auto min-[833px]:ms-3"
      aria-label="Search"
    >
      <MagnifyingGlassIcon className="block h-[15px] w-[15px] shrink-0" />
    </button>
  )
}