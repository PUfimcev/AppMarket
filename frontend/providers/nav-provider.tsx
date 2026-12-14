'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

type NavContextType = {
  submenueout: boolean
  setSubmenueout: (value: boolean) => void
}

const NavContext = createContext<NavContextType | null>(null)

export function NavProvider({
  children,
}: {
  children: ReactNode
}) {
  const [submenueout, setSubmenueout] = useState(false)

  return (
    <NavContext.Provider value={{ submenueout, setSubmenueout }}>
      {children}
    </NavContext.Provider>
  )
}

export function useNavContext(): NavContextType {
  const context = useContext(NavContext)
  if (context === null) {
    throw new Error('useNavContext must be used within NavProvider')
  }
  return context
}