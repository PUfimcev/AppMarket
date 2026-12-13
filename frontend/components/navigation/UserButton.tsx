import Link from 'next/link'
import { UserIcon } from '@heroicons/react/24/outline'

export default function UserButton() {
  return (
    <Link
      href="/account"
      className="inline-flex h-(--r-globalnav-height) shrink-0 items-center px-3 text-[color:var(--r-globalnav-color)] hover:text-[color:var(--r-globalnav-color-hover)] cursor-pointer"
      aria-label="Account"
      transitionTypes={['nav-forward']}
    >
      <UserIcon className="block h-[15px] w-[15px] shrink-0" />
    </Link>
  )
}