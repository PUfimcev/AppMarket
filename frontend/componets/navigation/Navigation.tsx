import { getCategories } from '@/services/api/category.service'
import NavigationItems from '@/componets/navigation/NavigationItems'

export default async function Navigation() {
  const categories = await getCategories()

  return (
    <>
      <nav
        className="max-[833px]:hidden ms-4 flex min-w-0 flex-1 overflow-visible"
        aria-label="Main"
      >
        <NavigationItems categories={categories} />
      </nav>
    </>
  )
}