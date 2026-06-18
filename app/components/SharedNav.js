'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function SharedNav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [showStrategy, setShowStrategy] = useState(false)

  const baseLinks = [
    { label: 'TRACKS',   href: '/#tracks'   },
    { label: 'TIMELINE', href: '/#timeline'  },
    { label: 'SPONSORS', href: '/sponsors'   },
    { label: 'GALLERY',  href: '/gallery'    },
    { label: 'TEAM',     href: '/team'       },
    { label: 'CONTACT',  href: '/#contact'   },
  ]

  useEffect(() => {
    if (pathname !== '/') {
      setShowStrategy(true)
      return
    }

    const updateStrategyVisibility = () => {
      const isScrolled = window.scrollY > 90
      const hasHash = window.location.hash === '#tracks' || window.location.hash === '#timeline'
      setShowStrategy(isScrolled || hasHash)
    }

    updateStrategyVisibility()
    window.addEventListener('scroll', updateStrategyVisibility)
    window.addEventListener('hashchange', updateStrategyVisibility)

    return () => {
      window.removeEventListener('scroll', updateStrategyVisibility)
      window.removeEventListener('hashchange', updateStrategyVisibility)
    }
  }, [pathname])

  const navLinks = pathname !== '/' || showStrategy ? [{ label: 'STRATEGY', href: '/' }, ...baseLinks] : baseLinks

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-black/10 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex flex-col leading-none hover:opacity-80 transition-opacity">
            <span className="font-heading text-xl font-black tracking-tight text-primary sm:text-2xl">HACKIFY 3.O</span>
            <span className="mt-1 text-[10px] tracking-[0.35em] text-primary/50 uppercase">3RD EDITION</span>
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-black/30 p-2 text-white/70 transition hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm font-semibold tracking-[0.15em] uppercase text-white/70 transition-colors hover:text-primary"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <div className="w-44 h-20 rounded-3xl overflow-hidden bg-black/10 border border-white/10 flex items-center justify-center p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/IedcLogo.jpeg"
              alt="IEDC Logo"
              className="h-full w-auto max-w-full object-contain"
            />
          </div>
          <div className="w-44 h-20 rounded-3xl overflow-hidden bg-black/10 border border-white/10 flex items-center justify-center p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/KSUMC.jpeg"
              alt="KSUM Logo"
              className="h-full w-auto max-w-full object-contain"
            />
          </div>
        </div>
      </nav>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-[520px]' : 'max-h-0'}`}>
        <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-8">
          <ul className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-black/95 p-4 backdrop-blur-xl">
            {navLinks.map((link) => (
              <li key={`mobile-${link.label}`}>
                <Link
                  href={link.href}
                  className="block rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/75 transition hover:bg-white/5 hover:text-primary"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                <div className="w-20 h-12 rounded-2xl bg-transparent flex items-center justify-center overflow-hidden border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/IedcLogo.jpeg" alt="IEDC Logo" className="max-h-10 max-w-full object-contain" />
                </div>
                <div className="w-20 h-12 rounded-2xl bg-transparent flex items-center justify-center overflow-hidden border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/KSUMC.jpeg" alt="KSUM Logo" className="max-h-10 max-w-full object-contain" />
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
