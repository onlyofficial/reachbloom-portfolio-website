import { Poppins } from 'next/font/google'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-proof',
})

type ProofCard = {
  title: string
  description: string
  footer: string
  accentText: string
  iconBg: string
  visualBg: string
  icon: ReactNode
  visual: ReactNode
}

function TrendIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m3.5 16.5 5.5-5.5 3.5 3.5 8-9" />
      <path d="M14.5 5.5H20V11" />
    </svg>
  )
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  )
}

function PackageIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.5 8.2 12 3.5 3.5 8.2v7.6L12 20.5l8.5-4.7V8.2Z" />
      <path d="M3.7 8.3 12 13l8.3-4.7" />
      <path d="M12 13v7.5" />
    </svg>
  )
}

function CrownIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m4 8.5 4.2 3.2L12 5l3.8 6.7L20 8.5l-1.6 8.5H5.6L4 8.5Z" />
      <path d="M6.5 20h11" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m5 12.5 4.2 4.2L19 7" />
    </svg>
  )
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 3v10M3 8h10" />
    </svg>
  )
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

const cards: ProofCard[] = [
  {
    title: 'Revenue',
    description:
      'From one website: ₹6 Lakh+ in revenue in 4 months via SEO and performance marketing.',
    footer: 'Single-website growth',
    accentText: 'text-[#2b4bff]',
    iconBg: 'bg-[#2b4bff]',
    visualBg: 'bg-[#edf1ff]',
    icon: <TrendIcon className="size-[19px]" />,
    visual: (
      <>
        <span className="absolute top-3 right-3 rounded-[11px] bg-[#0b1220] px-3 py-1.5 text-[10.5px] leading-none font-medium text-white shadow-[0_6px_16px_rgba(11,18,32,0.18)]">
          4-month sprint
        </span>
        <div className="absolute inset-x-3 bottom-3 rounded-[14px] bg-white p-3 shadow-[0_10px_26px_rgba(43,75,255,0.1)]">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[9.5px] leading-none font-medium tracking-[0.08em] text-[#7b849b] uppercase">
                Revenue generated
              </p>
              <p className="mt-2 text-[22px] leading-none font-semibold tracking-[-0.03em] text-[#0f172a]">
                ₹6 Lakh+
              </p>
            </div>
            <div className="flex h-11 w-[78px] shrink-0 items-end gap-1.5">
              {[36, 48, 42, 62, 74, 90].map((height, index) => (
                <span
                  key={height}
                  className={cn(
                    'flex-1 rounded-t-[4px] rounded-b-[2px]',
                    index === 5 && 'bg-[#5b4be8]',
                  )}
                  style={{
                    height: `${height}%`,
                    background:
                      index === 5
                        ? undefined
                        : 'linear-gradient(180deg, #9fb0ff 0%, #2b4bff 100%)',
                  }}
                />
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-[#eef0f5] pt-2.5">
            <span className="inline-flex items-center gap-1.5 text-[10px] leading-none font-medium text-[#5f6880]">
              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[#e8edff] text-[#2b4bff]">
                <TrendIcon className="size-2.5" />
              </span>
              Single website
            </span>
            <span className="text-[9px] leading-none font-medium tracking-[0.06em] text-[#98a0b3] uppercase">
              SEO + Ads
            </span>
          </div>
        </div>
      </>
    ),
  },
  {
    title: 'Traffic',
    description: 'A peak of 50k visitors per day, built entirely on pure organic SEO.',
    footer: 'Pure organic search',
    accentText: 'text-[#0b1220]',
    iconBg: 'bg-[#0b1220]',
    visualBg: 'bg-[#f1ecff]',
    icon: <SearchIcon className="size-[19px]" />,
    visual: (
      <>
        <div className="absolute inset-x-3 top-3 rounded-[14px] bg-white p-3 shadow-[0_10px_26px_rgba(91,75,232,0.1)]">
          <div className="flex items-center gap-2 rounded-full bg-[#f5f6fa] py-1.5 pr-1.5 pl-2.5">
            <SearchIcon className="size-3.5 shrink-0 text-[#7a8195]" />
            <span className="truncate text-[10.5px] leading-none font-medium text-[#6a7286]">
              rank #1 on Google
            </span>
            <span className="ml-auto rounded-full bg-[#0b1220] px-2 py-1 text-[8px] leading-none font-semibold tracking-[0.05em] text-white uppercase">
              Search
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-3">
            <div>
              <p className="text-[9.5px] leading-none font-medium tracking-[0.08em] text-[#7b849b] uppercase">
                Peak organic traffic
              </p>
              <p className="mt-2 text-[22px] leading-none font-semibold tracking-[-0.03em] text-[#0f172a]">
                50k{' '}
                <span className="text-[12px] font-medium tracking-normal text-[#7b849b]">
                  / day
                </span>
              </p>
            </div>
            <svg viewBox="0 0 96 44" className="h-11 w-[92px] shrink-0" aria-hidden="true">
              <path
                d="M2 36 C10 34 14 28 22 30 C30 32 34 20 42 22 C50 24 54 13 62 15 C70 17 76 8 92 5 L92 44 L2 44 Z"
                fill="#5b4be8"
                opacity="0.1"
              />
              <path
                d="M2 36 C10 34 14 28 22 30 C30 32 34 20 42 22 C50 24 54 13 62 15 C70 17 76 8 92 5"
                fill="none"
                stroke="#5b4be8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="92" cy="5" r="3" fill="#5b4be8" />
            </svg>
          </div>
        </div>
        <span className="absolute bottom-3 left-4 text-[9px] leading-none font-medium tracking-[0.06em] text-[#8a7fc4] uppercase">
          Organic only
        </span>
        <span className="absolute right-4 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#e4dcff] px-3 py-1.5 text-[10px] leading-none font-semibold text-[#4d3fd0]">
          <CheckIcon className="size-3" /> Pure SEO
        </span>
      </>
    ),
  },
  {
    title: 'Orders',
    description:
      'Over 1,000 products shipped to real customers, generating ₹600 average order value per day.',
    footer: '1,000+ orders shipped',
    accentText: 'text-[#5b4be8]',
    iconBg: 'bg-[#5b4be8]',
    visualBg: 'bg-[#eaf0ff]',
    icon: <PackageIcon className="size-[20px]" />,
    visual: (
      <div className="grid h-full grid-cols-2 gap-2 p-3">
        {[
          { label: 'Shipped', value: '1,000+', line: 'bg-[#b9c6ff]' },
          { label: 'Avg. order', value: '₹600', line: 'bg-[#c9c0ff]' },
          { label: 'Customers', value: 'Real', line: 'bg-[#c9c0ff]' },
        ].map((tile) => (
          <div
            key={tile.label}
            className="flex flex-col justify-between rounded-[12px] bg-white p-2.5 shadow-[0_6px_16px_rgba(43,75,255,0.07)]"
          >
            <span className="text-[9px] leading-none font-medium tracking-[0.07em] text-[#7b849b] uppercase">
              {tile.label}
            </span>
            <span className="text-[16px] leading-none font-semibold tracking-[-0.02em] text-[#0f172a]">
              {tile.value}
            </span>
            <span className={cn('h-1 w-6 rounded-full', tile.line)} />
          </div>
        ))}
        <div className="flex items-center justify-center gap-1.5 rounded-[12px] border border-dashed border-[#9db0ff] bg-white/45 text-[10.5px] font-semibold text-[#2b4bff]">
          <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[#dfe6ff]">
            <PlusIcon className="size-2.5" />
          </span>
          New order
        </div>
      </div>
    ),
  },
  {
    title: 'Rankings',
    description: 'Some of our Android apps rank as category kings on the Play Store.',
    footer: 'Android · Play Store',
    accentText: 'text-[#1f3bb8]',
    iconBg: 'bg-[#1f3bb8]',
    visualBg: 'bg-[#edf0fc]',
    icon: <CrownIcon className="size-[19px]" />,
    visual: (
      <>
        <span className="absolute top-3 left-3 grid size-9 place-items-center rounded-[11px] bg-white text-[#2b4bff] shadow-[0_6px_16px_rgba(43,75,255,0.1)]">
          <CrownIcon className="size-[18px]" />
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-white px-2.5 py-1.5 text-[9px] leading-none font-semibold tracking-[0.05em] text-[#2b4bff] uppercase shadow-[0_6px_16px_rgba(43,75,255,0.1)]">
          Category #1
        </span>
        <div className="absolute inset-x-5 bottom-0 flex h-[118px] items-end gap-2.5">
          <span
            className="flex-1 rounded-t-[10px]"
            style={{
              height: '32%',
              background: 'linear-gradient(180deg, #b6c4ff 0%, #7e94ff 100%)',
            }}
          />
          <span
            className="flex-1 rounded-t-[10px]"
            style={{
              height: '50%',
              background: 'linear-gradient(180deg, #8fa3ff 0%, #4f6bff 100%)',
            }}
          />
          <span
            className="flex-1 rounded-t-[10px]"
            style={{
              height: '72%',
              background: 'linear-gradient(180deg, #5f7cff 0%, #2b4bff 100%)',
            }}
          />
          <span
            className="flex-1 rounded-t-[10px]"
            style={{
              height: '100%',
              background: 'linear-gradient(180deg, #8f7fff 0%, #5b4be8 100%)',
            }}
          />
        </div>
      </>
    ),
  },
]

export function ProofNumbers() {
  return (
    <section
      id="results"
      className={cn('proof-clean bg-[#f0f1f5] text-[#101216]', poppins.variable)}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 sm:pb-20 lg:px-12 lg:pt-10 lg:pb-24 xl:px-16 xl:pt-12 xl:pb-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <p className="text-[11px] leading-none font-medium tracking-[0.08em] text-[#70757f] uppercase sm:text-xs lg:text-[13px]">
              The proof · Results
            </p>
            <h2 className="mt-5 text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-[#101216]">
              <span className="block">We don’t speak.</span>
              <span className="block text-[#2b4bff]">Our numbers do.</span>
            </h2>
          </div>
          <p className="max-w-[320px] text-[15px] leading-[1.6] text-[#5b6270] lg:pb-1.5">
            Real campaigns, real customers, real outcomes. A snapshot of what focused
            strategy and execution can do.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12 lg:gap-5 xl:grid-cols-4 xl:gap-6">
          {cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col rounded-[24px] border border-[#e3e6ed] bg-white p-3.5 shadow-[0_1px_2px_rgba(16,18,22,0.04)]"
            >
              <div
                aria-hidden="true"
                className={cn('relative h-[170px] overflow-hidden rounded-[16px]', card.visualBg)}
              >
                {card.visual}
              </div>

              <div className="flex flex-1 flex-col px-1.5 pt-4 pb-1.5 sm:px-2 sm:pb-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      'grid size-10 shrink-0 place-items-center rounded-[11px] text-white',
                      card.iconBg,
                    )}
                  >
                    {card.icon}
                  </span>
                  <h3
                    className={cn(
                      'text-[1.4rem] leading-none font-semibold tracking-[-0.025em] sm:text-[22px]',
                      card.accentText,
                    )}
                  >
                    {card.title}
                  </h3>
                </div>

                <p className="mt-3.5 text-[14.5px] leading-[1.5] font-semibold text-[#3b4352] sm:text-[15px]">
                  {card.description}
                </p>

                <div
                  className={cn(
                    'mt-auto flex items-center justify-between gap-3 pt-6 text-[13px] font-semibold sm:text-sm',
                    card.accentText,
                  )}
                >
                  <span>{card.footer}</span>
                  <ArrowRightIcon className="size-4 shrink-0" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
