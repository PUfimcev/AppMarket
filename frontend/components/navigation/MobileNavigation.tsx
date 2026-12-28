import { getCategoriesCached } from '@/services/api/category.service'
import BurgerMenu from '@/components/navigation/BurgerMenu'

/** Server wrapper: same data as desktop <Navigation />, passed into client flyout. */
export default async function MobileNavigation() {
  const categories = await getCategoriesCached()

  return <BurgerMenu categories={categories} />
}