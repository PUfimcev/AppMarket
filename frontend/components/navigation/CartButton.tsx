import Link from 'next/link'
import { ShoppingBagIcon } from '@heroicons/react/24/outline'

export default function CartButton() {
  return (
    <Link
      href="/cart"
      className="inline-flex h-(--r-globalnav-height) shrink-0 items-center px-3 text-[color:var(--r-globalnav-color)] hover:text-[color:var(--r-globalnav-color-hover)] cursor-pointer"
      aria-label="Shopping bag"
      transitionTypes={['nav-forward']}
    >
      <ShoppingBagIcon className="block h-[15px] w-[15px] shrink-0" />
    </Link>
  )
}