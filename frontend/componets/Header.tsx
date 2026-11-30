import { Suspense } from 'react'
import Navigation from '@/componets/navigation/Navigation'
import NavigationSkeleton from '@/componets/ui/NavigationSkeleton'
import BrandLogo from '@/componets/navigation/BrandLogo'
import SearchButton from '@/componets/navigation/SearchButton'
import UserButton from '@/componets/navigation/UserButton'
import CartButton from '@/componets/navigation/CartButton'
import BurgerButton from '@/componets/navigation/BurgerButton'

export default function Header() {
  return (
    <header
      className={`site-header sticky top-0 z-50 w-full overflow-visible select-none text-[17px] h-(--r-globalnav-height) max-h-(--r-globalnav-height) bg-[var(--globalnav-scrim-bg)] [backdrop-filter:var(--globalnav-backdrop-filter)] [-webkit-backdrop-filter:var(--globalnav-backdrop-filter)]`}
      style={{ viewTransitionName: 'site-header' }}
    >
      <div className="globalnav-content flex h-(--r-globalnav-height) flex-nowrap items-center justify-between overflow-visible">
        <BrandLogo />
        <Suspense fallback={<NavigationSkeleton />}>
          <Navigation />
        </Suspense>
        <SearchButton />
        <UserButton />
        <CartButton />
        <BurgerButton />
      </div>
    </header>
  )
}
