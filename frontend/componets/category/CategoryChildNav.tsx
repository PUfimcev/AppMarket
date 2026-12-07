import Link from 'next/link'
import CategoryImage from '@/componets/category/CategoryImage'
import type { CategoryChild } from '@/services/api/category.service'

export type CategoryChildSummary = Pick<
  CategoryChild,
  'slug' | 'name' | 'new_text' | 'icon_url'
>

type CategoryChildNavProps = {
  items: CategoryChildSummary[] | undefined
}

export default function CategoryChildNav({ items }: CategoryChildNavProps) {
  if (!items || items.length === 0) {
    return null
  }

  return (
    <nav aria-label="Subcategories">
      <ul className="m-0 flex list-none flex-wrap items-start justify-center gap-x-8 gap-y-6 p-0 sm:gap-x-10">
        {items.map((child) => (
          <li key={child.slug} className="min-w-[72px] max-w-[88px] flex-1 sm:max-w-none sm:flex-none">
            <Link
              href={`/${child.slug}`}
              className="group flex flex-col items-center gap-2 no-underline outline-offset-4 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071e3]"
              transitionTypes={['nav-forward']}
            >
              <CategoryImage path={child.icon_url} alt="" />
              <div className="text-center">
                <p className="m-0 text-[10px] font-normal leading-tight tracking-tight text-[color:var(--r-globalnav-color)] sm:text-xs">
                  {child.name}
                </p>
                {child.new_text ? (
                  <p className="m-0 mt-0.5 text-[10px] font-medium text-[#bf4800]">{child.new_text}</p>
                ) : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}