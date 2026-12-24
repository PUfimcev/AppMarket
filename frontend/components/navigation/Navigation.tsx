import { getCategoriesCached } from '@/services/api/category.service'
import NavigationItems from '@/components/navigation/NavigationItems'

export default async function Navigation() {
  const categories = await getCategoriesCached()

  return (
      <nav
        className="max-[833px]:hidden ms-4 flex min-w-0 flex-1 overflow-visible"
        aria-label="Main"
      >
        <NavigationItems categories={categories} />
      </nav>
  )
}