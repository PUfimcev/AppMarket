import { Suspense } from 'react'
import Navigation from '@/components/navigation/Navigation'
import NavigationSkeleton from '@/components/ui/NavigationSkeleton'
import BrandLogo from '@/components/navigation/BrandLogo'
import HeaderSearchButton from '@/components/navigation/HeaderSearchButton'
import UserButton from '@/components/navigation/UserButton'
import CartButton from '@/components/navigation/CartButton'
import MobileNavigation from '@/components/navigation/MobileNavigation'
import BurgerMenuSkeleton from '@/components/ui/BurgerMenuSkeleton'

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
        <HeaderSearchButton />
        <UserButton />
        <CartButton />
        <Suspense fallback={<BurgerMenuSkeleton />}>
          <MobileNavigation />
        </Suspense>
      </div>
    </header>
  )
}
