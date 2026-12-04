import Link from 'next/link'
import Image from 'next/image'

export default function BrandLogo(){

  return (<Link
    href="/"
    className="inline-flex h-(--r-globalnav-height) shrink-0 items-center px-3 mr-3"
    aria-label="Home"
    transitionTypes={['nav-forward']}
  >
    <Image
      className="h-[15px] w-[15px] dark:invert"
      src="/images/icons/apple.svg"
      alt="Apple Logo"
      width={50}
      height={50}
      priority
    />
  </Link>)
}