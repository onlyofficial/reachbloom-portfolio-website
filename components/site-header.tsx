'use client'

import { useEffect, useState } from 'react'
import { poppins } from '@/lib/fonts'
import { cn } from '@/lib/utils'
import { defaultWhatsAppMessage, site, whatsappUrl } from '@/lib/site'
import {
  ArrowUpRight,
  BloomMark,
  CloseIcon,
  InstagramIcon,
  MenuIcon,
  WhatsAppIcon,
} from './icons'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Results', href: '#results' },
  { label: 'Work', href: '#proof-of-work' },
  { label: 'Team', href: '#team' },
]

const menuLinks = [...navLinks, { label: 'Contact', href: '#contact' }]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpointChange = () => {
      if (desktop.matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpointChange)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpointChange)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={cn(
        'proof-clean fixed inset-x-0 top-0 z-50 px-3 pt-3 text-[#101216] sm:px-6 sm:pt-4 lg:px-8',
        poppins.variable,
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[13px] focus:bg-[#0b1220] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <div
        className={cn(
          'relative z-50 mx-auto flex h-16 max-w-[1312px] items-center justify-between rounded-[20px] border border-[#e3e6ed] bg-white/95 pr-2.5 pl-4 backdrop-blur-xl transition-shadow duration-300 sm:pl-5',
          scrolled && !open
            ? 'shadow-[0_14px_40px_-18px_rgba(11,18,32,0.35)]'
            : 'shadow-[0_8px_24px_-18px_rgba(11,18,32,0.25)]',
        )}
      >
        <a
          href="#top"
          onClick={closeMenu}
          aria-label="Reachbloom Media — back to top"
          className="flex items-center gap-2.5"
        >
          <BloomMark className="size-7 shrink-0 text-[#0b1220]" dotClassName="fill-[#2b4bff]" />
          <span className="font-serif text-[1.6rem] leading-none tracking-[-0.01em]">
            Reachbloom
            <span className="ml-0.5 align-super font-sans text-[0.55rem] font-medium tracking-normal text-[#5b6270]">
              ®
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-[12px] px-4 py-2.5 text-[15px] leading-none font-medium text-[#3b4352] transition-colors duration-200 hover:bg-[#edf1ff] hover:text-[#2b4bff]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={closeMenu}
            className="group hidden h-11 items-center gap-2 rounded-[13px] bg-[#2b4bff] px-5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#0b1220] sm:inline-flex"
          >
            Start a project
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 items-center gap-2 rounded-[13px] bg-[#edf1ff] px-4 text-[15px] font-medium text-[#101216] transition-colors duration-200 hover:bg-[#dfe6ff] lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
            {open ? <CloseIcon className="size-4" /> : <MenuIcon className="size-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#f0f1f5] px-3 pt-24 pb-3 sm:px-6 sm:pb-6 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-1 flex-col">
            <ul className="rounded-[24px] bg-white p-2">
              {menuLinks.map((link) => (
                <li key={link.href} className="border-b border-[#eef0f5] last:border-0">
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between gap-4 rounded-[16px] px-4 py-4 text-[1.65rem] leading-tight font-semibold tracking-[-0.03em] transition-colors hover:bg-[#edf1ff] hover:text-[#2b4bff]"
                  >
                    {link.label}
                    <ArrowUpRight className="size-5 text-[#2b4bff]" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto grid gap-2.5 pt-6 sm:grid-cols-2">
              <a
                href={whatsappUrl(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex h-14 items-center justify-between gap-3 rounded-[16px] bg-[#2b4bff] px-5 text-[15px] font-semibold text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <WhatsAppIcon className="size-5" />
                  WhatsApp us
                </span>
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex h-14 items-center justify-between gap-3 rounded-[16px] border border-[#dfe2ea] bg-white px-5 text-[15px] font-medium"
              >
                <span className="inline-flex items-center gap-2.5">
                  <InstagramIcon className="size-5" />
                  @{site.instagramHandle}
                </span>
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
