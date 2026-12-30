'use client'

import Image from 'next/image'
import { Inter, Lato, Poppins } from 'next/font/google'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { ArrowDown, ArrowUpRight } from './icons'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-hero',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-hero-lato',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
  variable: '--font-hero-poppins',
})

const team = [
  {
    name: 'Yash Chauhan',
    role: 'Founder & Client Lead',
    image: '/images/team-yash.webp',
    alt: 'Portrait of Yash Chauhan, Founder and Client Lead at Reachbloom Media',
  },
  {
    name: 'Abhiraj Singh',
    role: 'Technical Team',
    image: '/images/team-abhiraj.webp',
    alt: 'Portrait of Abhiraj Singh, Technical Team at Reachbloom Media',
  },
  {
    name: 'Utsav Jha',
    role: 'Technical Team',
    image: '/images/team-utsav.webp',
    alt: 'Portrait of Utsav Jha, Technical Team at Reachbloom Media',
  },
]

const ROTATE_MS = 4200

function PlayIcon() {
  return (
    <svg viewBox="0 0 12 12" className="size-3" fill="currentColor" aria-hidden="true">
      <path d="M3.2 1.8 10 6l-6.8 4.2V1.8Z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 12 12" className="size-3" fill="currentColor" aria-hidden="true">
      <rect x="2.3" y="1.8" width="2.7" height="8.4" rx="0.8" />
      <rect x="7" y="1.8" width="2.7" height="8.4" rx="0.8" />
    </svg>
  )
}

export function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [resetTick, setResetTick] = useState(0)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) setPaused(true)
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setPaused(true)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (paused || hovered) return
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % team.length)
    }, ROTATE_MS)
    return () => window.clearInterval(id)
  }, [paused, hovered, resetTick])

  const selectMember = (index: number) => {
    setActive(index)
    setResetTick((tick) => tick + 1)
  }

  return (
    <section
      id="top"
      className={cn(
        'hero-clean relative overflow-hidden bg-[#f5f6fa] text-[#0b1220]',
        inter.variable,
        lato.variable,
        poppins.variable,
      )}
      style={{
        background:
          'radial-gradient(1100px 620px at 82% 38%, rgba(91, 75, 232, 0.1), transparent 68%), #f5f6fa',
      }}
    >
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1320px] items-center px-5 pt-28 pb-16 leading-none sm:px-8 sm:pt-32 sm:pb-20 lg:px-10 lg:pt-36">
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[1.08fr_0.92fr] md:gap-8 lg:gap-14">
          <div className="max-w-[42rem]">
            <p className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.2em] text-slate-500 uppercase sm:text-[13px]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#5b4be8]" />
              Reachbloom Media
            </p>

            <h1 className="mt-6 text-[clamp(3.05rem,13vw,4.3rem)] leading-[0.98] font-extrabold tracking-[-0.045em] text-[#0b1220] md:text-[clamp(3.25rem,6.4vw,6rem)]">
              <span className="relative block w-fit">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 100"
                  preserveAspectRatio="none"
                  className="hero-brush"
                >
                  <path
                    fill="#d9d0ff"
                    d="M 16 30 C 42 18 84 20 128 16 C 180 10 236 16 290 12 C 348 8 406 14 462 11 C 508 9 548 14 574 22 C 584 25 588 32 580 37 C 566 44 576 50 584 55 C 592 61 584 67 568 70 C 548 75 548 82 560 86 C 566 90 560 96 544 95 C 512 97 484 88 450 92 C 410 97 374 87 334 92 C 296 97 258 88 220 92 C 182 97 146 87 108 92 C 78 96 50 90 26 94 C 8 96 2 88 10 80 C 20 72 6 64 12 56 C 18 48 4 38 16 30 Z"
                  />
                  <path
                    fill="#d9d0ff"
                    d="M 574 31 C 584 28 592 27 599 26 C 594 34 585 39 574 42 Z"
                  />
                  <path
                    fill="#d9d0ff"
                    opacity="0.95"
                    d="M 582 50 C 588 48 594 47 600 46 C 594 53 588 57 580 60 Z"
                  />
                  <path
                    fill="#d9d0ff"
                    opacity="0.9"
                    d="M 566 68 C 580 64 591 62 600 60 C 592 69 580 74 568 78 Z"
                  />
                  <path
                    fill="#d9d0ff"
                    opacity="0.8"
                    d="M 546 86 C 564 80 582 77 597 75 C 584 84 566 90 548 93 Z"
                  />
                  <path
                    fill="#d9d0ff"
                    opacity="0.9"
                    d="M 4 68 C 10 58 20 50 34 44 C 24 54 16 66 10 82 Z"
                  />
                  <path
                    fill="#efeaff"
                    opacity="0.65"
                    d="M 128 26 C 188 20 246 25 304 22 C 356 19 408 23 458 21 C 406 28 356 29 304 31 C 246 34 188 30 132 34 Z"
                  />
                  <path
                    fill="#efeaff"
                    opacity="0.5"
                    d="M 100 76 C 160 70 222 74 282 71 C 334 68 384 71 428 68 C 380 76 332 79 282 81 C 220 84 160 82 104 85 Z"
                  />
                </svg>
                <span className="hero-brush-text relative z-10 block">We Deliver</span>
              </span>
              <span className="block">What We</span>
              <span className="block text-[#2563eb]">Promise</span>
            </h1>

            <p className="hero-subheading mt-6 max-w-[36rem] text-[clamp(1.1rem,2vw,1.45rem)] leading-[1.45] font-bold tracking-[-0.01em] text-[#5b4be8] md:mt-7">
              You are losing 25% on an avg by not choosing us.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-10">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0b1220] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_16px_32px_-14px_rgba(11,18,32,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b2438]"
              >
                Start a project
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#0b1220] transition-colors duration-200 hover:text-[#5b4be8]"
              >
                See what we do
                <span className="grid size-8 place-items-center rounded-full border border-slate-300 transition-all duration-300 group-hover:border-[#5b4be8] group-hover:bg-white">
                  <ArrowDown className="size-3.5" />
                </span>
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-[360px] sm:max-w-[390px] md:max-w-[345px] lg:max-w-[410px] xl:max-w-[430px]">
              <div
                className="relative pr-6 pb-6 sm:pr-7 sm:pb-7 lg:pr-9 lg:pb-9"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-7 top-12 bottom-16 rounded-[48px] bg-[#5b4be8]/35 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-[76%] w-[76%] rounded-[40px] bg-[#0b1220]/20 blur-2xl"
                />

                <div
                  className="relative aspect-[4/4.72]"
                  role="group"
                  aria-roledescription="carousel"
                  aria-label="Reachbloom Media team"
                >
                  {team.map((member, index) => {
                    const position = (index - active + team.length) % team.length
                    return (
                      <article
                        key={member.name}
                        data-position={position}
                        aria-hidden={position !== 0}
                        className="hero-team-card absolute inset-0 flex flex-col rounded-[30px] border border-slate-900/[0.06] bg-white p-2.5 shadow-[0_30px_70px_-24px_rgba(15,23,42,0.45),0_8px_24px_-12px_rgba(15,23,42,0.18)]"
                      >
                        <div className="relative flex-1 overflow-hidden rounded-[22px] bg-[#e9ebf4]">
                          <Image
                            src={member.image}
                            alt={member.alt}
                            fill
                            loading="eager"
                            sizes="(min-width: 1280px) 430px, (min-width: 1024px) 410px, (min-width: 768px) 345px, 360px"
                            className="object-cover object-top"
                          />
                          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#0b1220] uppercase backdrop-blur-md">
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-[#5b4be8]"
                            />
                            Reachbloom Media
                          </span>
                          <span className="absolute right-3 bottom-3 rounded-full bg-[#0b1220]/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-white backdrop-blur-md">
                            0{index + 1} / 0{team.length}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3 px-3 pt-3.5 pb-2 sm:px-4 sm:pb-2.5">
                          <div className="min-w-0">
                            <p className="truncate text-[17px] font-bold tracking-[-0.02em] text-[#0b1220] sm:text-[18px]">
                              {member.name}
                            </p>
                            <p className="mt-0.5 truncate text-[13px] font-medium text-slate-500">
                              {member.role}
                            </p>
                          </div>
                          <span
                            aria-hidden="true"
                            className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f1f0fe] text-[#5b4be8]"
                          >
                            <ArrowUpRight className="size-4" />
                          </span>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 pr-6 pl-1 sm:pr-7 lg:pr-9">
                <div className="flex items-center gap-1.5">
                  {team.map((member, index) => (
                    <button
                      key={member.name}
                      type="button"
                      onClick={() => selectMember(index)}
                      aria-label={`Show ${member.name}`}
                      aria-pressed={index === active}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-500',
                        index === active
                          ? 'w-8 bg-[#5b4be8]'
                          : 'w-3 bg-slate-300 hover:bg-slate-400',
                      )}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPaused((value) => !value)
                    setResetTick((tick) => tick + 1)
                  }}
                  aria-label={paused ? 'Play team carousel' : 'Pause team carousel'}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-slate-500 uppercase transition-colors duration-200 hover:border-slate-300 hover:text-[#0b1220]"
                >
                  {paused ? <PlayIcon /> : <PauseIcon />}
                  {paused ? 'Play' : 'Pause'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
