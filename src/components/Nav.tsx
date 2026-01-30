'use client'

import Link from 'next/link'

const links = [
  { href: '/', label: 'Home' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/design-agent', label: 'Design Agent' },
  { href: '/moltbot', label: 'Moltbot Scripts' },
  { href: '/questions', label: 'Top 100 Questions' },
  { href: '/fail-db', label: 'FAIL Database' },
  { href: '/lms', label: 'LMS & Certification' },
  { href: '/scriptbook', label: 'Inspector Scriptbook' },
]

export function Nav() {
  return (
    <nav className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-3">
        <Link href="/" className="font-semibold text-sky-700">
          AFH Consultant Curriculum
        </Link>
        <div className="flex flex-wrap gap-2">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
