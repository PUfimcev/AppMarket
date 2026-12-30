import CategoryHomeHero from '@/components/home/CategoryHomeHero'
import CategoryHomeTile from '@/components/home/CategoryHomeTile'
import { getCategoriesCached } from '@/services/api/category.service'

export default async function HomeCategoriesSection() {
  const categories = await getCategoriesCached()

  if (categories.length === 0) {
    return null
  }

  const heroes = categories.slice(0, 2)
  const tiles = categories.slice(2, 6)

  return (
    <section className="flex w-full flex-col gap-2 sm:gap-3" aria-label="Categories">
      {heroes.map((category, index) => (
        <CategoryHomeHero key={category.slug} category={category} priority={index === 0} />
      ))}
      {tiles.length > 0 ? (
        <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2 sm:gap-3 sm:auto-rows-fr">
          {tiles.map((category) => (
            <li key={category.slug} className="flex min-h-0 min-w-0">
              <CategoryHomeTile category={category} />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}