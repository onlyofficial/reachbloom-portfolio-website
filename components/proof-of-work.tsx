'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { poppins } from '@/lib/fonts'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

/** Height of the desktop board, in the same units as `x`, `y` and `w` (1 = 1% of its width). */
const BOARD_HEIGHT = 88

type Shot = {
  file: string
  width: number
  height: number
  source: string
  caption: string
  /** Desktop position and width on the board, plus how much it grows when active. */
  x: number
  y: number
  w: number
  grow: number
  /** Placement in the 12-column grid used below `lg`. */
  mobile: string
  mobileSide: 'left' | 'right'
  mobileGrow: number
}

const shots: Shot[] = [
  {
    file: 'google-analytics',
    width: 804,
    height: 640,
    source: 'Google Analytics',
    caption: '76K users in 28 days',
    x: 0,
    y: 11,
    w: 18,
    grow: 1.9,
    mobile: 'col-span-7 mt-24',
    mobileSide: 'left',
    mobileGrow: 1.6,
  },
  {
    file: 'adsense',
    width: 720,
    height: 1397,
    source: 'Google AdSense',
    caption: 'US$126 earned in a month',
    x: 46.5,
    y: 2,
    w: 15,
    grow: 1.7,
    mobile: 'col-span-5 col-start-8 mt-12',
    mobileSide: 'right',
    mobileGrow: 1.9,
  },
  {
    file: 'jetpack',
    width: 1483,
    height: 804,
    source: 'Jetpack Stats',
    caption: 'Monthly views climbed to 8K+',
    x: 19,
    y: 0,
    w: 24,
    grow: 1.6,
    mobile: 'col-span-10',
    mobileSide: 'left',
    mobileGrow: 1.2,
  },
  {
    file: 'ezoic',
    width: 1600,
    height: 516,
    source: 'Ezoic',
    caption: 'US$22.15 ad earnings in 7 days',
    x: 65,
    y: 0,
    w: 35,
    grow: 1.5,
    mobile: 'col-span-10 col-start-3',
    mobileSide: 'right',
    mobileGrow: 1.2,
  },
  {
    file: 'live-traffic',
    width: 1599,
    height: 899,
    source: 'Live traffic counter',
    caption: '3,717 visitors in a day, 126 live',
    x: 20.5,
    y: 20.5,
    w: 22,
    grow: 1.8,
    mobile: 'col-span-10 col-start-2',
    mobileSide: 'left',
    mobileGrow: 1.12,
  },
  {
    file: 'meta-ads',
    width: 389,
    height: 422,
    source: 'Meta Ads',
    caption: 'A sale for just ₹50',
    x: 65,
    y: 19,
    w: 12,
    grow: 1.9,
    mobile: 'col-span-5',
    mobileSide: 'left',
    mobileGrow: 1.9,
  },
  {
    file: 'ad-manager-total',
    width: 670,
    height: 358,
    source: 'Google Ad Manager',
    caption: '₹2.4 lakh from 1.01M impressions',
    x: 80,
    y: 21,
    w: 20,
    grow: 1.8,
    mobile: 'col-span-7 mt-10',
    mobileSide: 'right',
    mobileGrow: 1.6,
  },
  {
    file: 'shopify-day',
    width: 1600,
    height: 708,
    source: 'Shopify',
    caption: '15 orders worth ₹14,985 in a single day',
    x: 30,
    y: 42,
    w: 43,
    grow: 1.4,
    mobile: 'col-span-11',
    mobileSide: 'left',
    mobileGrow: 1.09,
  },
  {
    file: 'facebook-traffic',
    width: 1280,
    height: 640,
    source: 'WordPress Stats',
    caption: '4,104 views in a day, led by Facebook',
    x: 1.5,
    y: 40.5,
    w: 25,
    grow: 1.7,
    mobile: 'col-span-10 col-start-3',
    mobileSide: 'right',
    mobileGrow: 1.2,
  },
  {
    file: 'shopify-month',
    width: 720,
    height: 1600,
    source: 'Shopify',
    caption: '₹4.42 lakh sales in 30 days, up 70%',
    x: 78,
    y: 40,
    w: 14.5,
    grow: 1.7,
    mobile: 'col-span-5 row-span-2',
    mobileSide: 'left',
    mobileGrow: 1.9,
  },
  {
    file: 'google-traffic',
    width: 1280,
    height: 708,
    source: 'WordPress Stats',
    caption: '3,215 views from Google Search in a day',
    x: 3.5,
    y: 65,
    w: 25,
    grow: 1.7,
    mobile: 'col-span-7 mt-8',
    mobileSide: 'right',
    mobileGrow: 1.6,
  },
  {
    file: 'ad-manager-day',
    width: 1004,
    height: 537,
    source: 'Google Ad Manager',
    caption: 'US$226 in a day at US$40.59 eCPM',
    x: 42,
    y: 69,
    w: 24,
    grow: 1.7,
    mobile: 'col-span-7',
    mobileSide: 'right',
    mobileGrow: 1.6,
  },
]

function shotStyle(shot: Shot, index: number) {
  const imageHeight = (shot.w * shot.height) / shot.width
  // Growing from a proportional origin keeps an enlarged card inside the board.
  const originX = (shot.x / (100 - shot.w)) * 100
  const originY = Math.min(100, (shot.y / (BOARD_HEIGHT - imageHeight)) * 100)

  // Below `lg`, the first and last rows grow inward so they don't cover other sections.
  const mobileOriginY = index < 2 ? 'top' : index >= shots.length - 3 ? 'bottom' : 'center'

  return {
    '--x': `${shot.x}%`,
    '--y': `${(shot.y / BOARD_HEIGHT) * 100}%`,
    '--w': `${shot.w}%`,
    '--grow': shot.grow,
    '--origin': `${originX.toFixed(1)}% ${originY.toFixed(1)}%`,
    '--m-grow': shot.mobileGrow,
    '--m-origin': `${shot.mobileSide} ${mobileOriginY}`,
  } as CSSProperties
}

export function ProofOfWork() {
  const boardRef = useRef<HTMLUListElement>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [pinned, setPinned] = useState<string | null>(null)
  const active = hovered ?? pinned

  useEffect(() => {
    if (!active) return

    const clear = () => {
      setHovered(null)
      setPinned(null)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') clear()
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element
      if (!boardRef.current?.contains(target) || !target.closest('button')) clear()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [active])

  return (
    <section
      id="proof-of-work"
      aria-labelledby="proof-of-work-title"
      className={cn(
        'proof-clean overflow-x-clip bg-[#f0f1f5] text-[#101216]',
        poppins.variable,
      )}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-20 sm:px-6 sm:pb-24 lg:px-12 lg:pb-28 xl:px-16 xl:pb-32">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <p className="text-[11px] leading-none font-medium tracking-[0.08em] text-[#70757f] uppercase sm:text-xs lg:text-[13px]">
              Proof of work · Screenshots
            </p>
            <h2
              id="proof-of-work-title"
              className="mt-5 text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.035em]"
            >
              <span className="block">Don’t take our word.</span>
              <span className="block text-[#2b4bff]">See the dashboards.</span>
            </h2>
          </div>
          <p className="max-w-[320px] text-[15px] leading-[1.6] text-[#5b6270] lg:pb-1.5">
            Screenshots from the accounts we’ve worked on. Hover or tap any one to take a
            closer look.
          </p>
        </div>

        <ul
          ref={boardRef}
          style={{ '--board': `100 / ${BOARD_HEIGHT}` } as CSSProperties}
          className="relative mx-auto mt-10 grid max-w-[600px] grid-cols-12 items-start gap-x-3 gap-y-6 lg:mt-14 lg:block lg:aspect-(--board) lg:max-w-none"
        >
          {shots.map((shot, index) => {
            const isActive = active === shot.file

            return (
              <li
                key={shot.file}
                style={shotStyle(shot, index)}
                className={cn(
                  'relative transition-[z-index] lg:absolute lg:top-(--y) lg:left-(--x) lg:mt-0 lg:w-(--w)',
                  shot.mobile,
                  isActive ? 'z-20 duration-0' : 'z-0 duration-300',
                )}
              >
                <Reveal delay={(index % 4) * 80}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse') setHovered(shot.file)
                    }}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(':focus-visible')) setHovered(shot.file)
                    }}
                    onBlur={() => setHovered(null)}
                    onClick={() => setPinned(pinned === shot.file ? null : shot.file)}
                    className={cn(
                      'block w-full origin-(--m-origin) cursor-pointer rounded-[16px] border border-[#e3e6ed] bg-white p-1.5 text-left transition-[scale,opacity,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:origin-(--origin) lg:rounded-[20px]',
                      isActive
                        ? 'scale-(--m-grow) shadow-[0_18px_44px_-10px_rgba(11,18,32,0.35)] lg:scale-(--grow)'
                        : 'shadow-[0_8px_24px_-12px_rgba(11,18,32,0.18)]',
                      active && !isActive && 'scale-[0.97] opacity-50',
                    )}
                  >
                    <Image
                      src={`/images/work/${shot.file}.webp`}
                      alt={`${shot.source} screenshot`}
                      width={shot.width}
                      height={shot.height}
                      className="h-auto w-full rounded-[11px] border border-[#eef0f5] lg:rounded-[14px]"
                    />
                    <span className="block px-1 pt-2 pb-1 text-[11px] leading-[1.35] font-semibold text-[#3b4352] lg:px-1.5 xl:text-[12.5px]">
                      {shot.caption}
                    </span>
                  </button>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
