'use client'

import {
  Bars3Icon,
  ChevronLeftIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Category } from '@/services/api/category.service'
import NavigationItemsMob from '@/components/navigation/NavigationItemsMob'

const FLYOUT_MS = 800
const MENU_EASE = 'cubic-bezier(0.32, 0.72, 0, 1)'

const panelMotion = (isOut: boolean): React.CSSProperties => ({
  animation: isOut
    ? `mobile-menu-slide-out ${FLYOUT_MS}ms ${MENU_EASE} both`
    : `mobile-menu-slide-in ${FLYOUT_MS}ms ${MENU_EASE} both`,
})

type Props = {
  categories: Category[]
}

export default function BurgerMenu({ categories }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isOut, setIsOut] = useState(false)
  const [activeParent, setActiveParent] = useState<Category | null>(null)

  const closeFlyout = useCallback(() => {
    if (isOut) {
      return
    }
    setIsOut(true)
    window.setTimeout(() => {
      setMenuOpen(false)
      setIsOut(false)
      setActiveParent(null)
    }, FLYOUT_MS)
  }, [isOut])

  const toggleMenu = useCallback(() => {
    if (menuOpen) {
      closeFlyout()
      return
    }
    setActiveParent(null)
    setMenuOpen(true)
    setIsOut(false)
  }, [menuOpen, closeFlyout])

  const closeSubmenu = useCallback(() => {
    setActiveParent(null)
  }, [])

  const inSubmenu = activeParent !== null

  return (
    <>
      <button
        type="button"
        className="inline-flex h-(--r-globalnav-height) shrink-0 items-center px-3 text-[color:var(--r-globalnav-color)] min-[833px]:hidden min-[833px]:cursor-pointer"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        <Bars3Icon className="block h-[15px] w-[15px] shrink-0" />
      </button>

      {menuOpen &&
        createPortal(
          <div
            className="mobile-menu-panel fixed inset-x-0 top-0 z-51 flex h-dvh max-h-dvh w-full flex-col overflow-hidden bg-(--globalnav-flyout-bg) min-[833px]:hidden"
            style={panelMotion(isOut)}
            role="dialog"
            aria-modal="true"
            aria-label={inSubmenu ? `${activeParent?.name} menu` : 'Main menu'}
          >
            <div className="mobile-menu-bar flex h-(--r-globalnav-height) max-h-(--r-globalnav-height) w-full shrink-0 items-center gap-2 bg-(--globalnav-flyout-bg) px-3 text-[17px] select-none [backdrop-filter:var(--globalnav-backdrop-filter)] [-webkit-backdrop-filter:var(--globalnav-backdrop-filter)]">
              {inSubmenu ? (
                <button
                  type="button"
                  className="inline-flex h-(--r-globalnav-height) shrink-0 items-center gap-1 px-2 text-[color:var(--r-globalnav-color)]"
                  aria-label="Back to main menu"
                  onClick={closeSubmenu}
                >
                  <ChevronLeftIcon className="block h-[20px] w-[20px] shrink-0" />
                </button>
              ) : (
                <span className="w-9 shrink-0" aria-hidden />
              )}
              <p className="m-0 min-w-0 flex-1 truncate text-center text-[15px] font-semibold text-[color:var(--r-globalnav-color)]">
                {inSubmenu ? activeParent?.name : '\u00A0'}
              </p>
              <button
                type="button"
                className="inline-flex h-(--r-globalnav-height) shrink-0 items-center px-2 text-[color:var(--r-globalnav-color)]"
                aria-label="Close menu"
                onClick={closeFlyout}
              >
                <XMarkIcon className="block h-[20px] w-[20px] shrink-0" />
              </button>
            </div>
            <nav
              className="flex min-h-0 flex-1 flex-col overflow-hidden pl-10 pr-6 pb-8 pt-2"
              aria-label="Mobile navigation"
            >
              <NavigationItemsMob
                categories={categories}
                activeParent={activeParent}
                onOpenParent={setActiveParent}
                onNavigate={closeFlyout}
              />
            </nav>
          </div>,
          document.body,
        )}
    </>
  )
}