'use client'

import Link from 'next/link'
import type { Category, CategoryChild } from '@/services/api/category.service'
import { ChevronRightIcon } from '@heroicons/react/24/outline'

const rowButton =
  'flex w-full items-center gap-3 border-0 bg-transparent py-3 text-left text-[30px] font-semibold leading-tight tracking-[-0.022em] text-[color:var(--r-globalnav-color)]'

const rowLink =
  'flex w-full items-center gap-3 py-3 text-[30px] font-semibold leading-tight tracking-[-0.022em] text-[color:var(--r-globalnav-color)] no-underline'

const childLink =
  'block py-3 text-[20px] font-normal leading-snug text-[color:var(--r-globalnav-color-secondary)] no-underline transition-colors hover:text-[color:var(--r-globalnav-color-hover)]'

type Props = {
  categories: Category[]
  activeParent: Category | null
  onOpenParent: (category: Category) => void
  onNavigate: () => void
}

export default function NavigationItemsMob({
  categories,
  activeParent,
  onOpenParent,
  onNavigate,
}: Props) {
  const inSubmenu = activeParent !== null

  return (
    <div className="mobile-nav-stack relative min-h-[200px] flex-1 overflow-hidden">
      <div
        className={`mobile-nav-root absolute inset-0 overflow-y-auto transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          inSubmenu
            ? 'pointer-events-none -translate-x-[14%] opacity-0'
            : 'translate-x-0 opacity-100'
        }`}
        aria-hidden={inSubmenu}
      >
        <ul className="m-0 flex list-none flex-col p-0">
          {categories.map((category) => {
            const hasChildren = (category.children?.length ?? 0) > 0

            return (
              <li key={category.slug}>
                {hasChildren ? (
                  <button
                    type="button"
                    className={rowButton}
                    onClick={() => onOpenParent(category)}
                  >
                    <span className="min-w-0 flex-1">{category.name}</span>
                  </button>
                ) : (
                  <Link
                    href={`/${category.slug}`}
                    className={rowLink}
                    transitionTypes={['nav-forward']}
                    onClick={onNavigate}
                  >
                    {category.name}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>

      <div
        className={`mobile-nav-child absolute inset-0 overflow-y-auto pl-3 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          inSubmenu ? 'translate-x-0' : 'pointer-events-none translate-x-full'
        }`}
        aria-hidden={!inSubmenu}
      >
        {activeParent ? (
          <ul className="m-0 flex list-none flex-col p-0">
            <li>
              <Link
                href={`/${activeParent.slug}`}
                className={`${childLink} text-[26px] font-semibold text-[color:var(--r-globalnav-color)]`}
                transitionTypes={['nav-forward']}
                onClick={onNavigate}
              >
                Shop {activeParent.name}
              </Link>
            </li>
            {activeParent.children?.map((child: CategoryChild) => (
              <li key={child.slug}>
                <Link
                  href={`/${child.slug}`}
                  className={childLink}
                  transitionTypes={['nav-forward']}
                  onClick={onNavigate}
                >
                  {child.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  )
}