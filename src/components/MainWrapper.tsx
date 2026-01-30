'use client'

import { usePathname } from 'next/navigation'

export function MainWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'

  if (isHome) {
    return <main className="min-h-screen">{children}</main>
  }
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
    </main>
  )
}
