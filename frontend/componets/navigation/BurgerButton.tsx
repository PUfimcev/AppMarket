import { Bars3Icon } from '@heroicons/react/24/outline'

export default function BurgerButton() {
  return (
    <button
      type="button"
      className="inline-flex h-(--r-globalnav-height) shrink-0 items-center px-3 text-[color:var(--r-globalnav-color)] hover:text-[color:var(--r-globalnav-color-hover)] cursor-pointer min-[833px]:hidden"
      aria-label="Open menu"
    >
      <Bars3Icon className="block h-[15px] w-[15px] shrink-0" />
    </button>
  )
}