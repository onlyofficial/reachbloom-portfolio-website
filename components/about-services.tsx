import { Poppins, Space_Mono } from 'next/font/google'
import { cn } from '@/lib/utils'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-about',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-about-mono',
})

const cards = [
  {
    pill: 'Search & AI',
    label: 'Search and AI services',
    heading: ['Be found.', 'Be cited.', 'Be chosen.'],
    meta: 'SEO · GEO · AEO · Google Ads',
    surface: 'bg-[#d9d0ff] text-[#0f1115]',
    metaText: 'text-[#3c3655]',
  },
  {
    pill: 'Creative & Social',
    label: 'Creative and social services',
    heading: ['Stop the scroll.', 'Earn the click.', 'Stay remembered.'],
    meta: 'Meta Ads · Video · Social Media',
    surface: 'border-2 border-dashed border-[#9db0ff] bg-[#eaf0ff] text-[#0f1115]',
    metaText: 'text-[#45506a]',
  },
]

function PlusIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M8 3v10M3 8h10" />
    </svg>
  )
}

export function AboutServices() {
  return (
    <section
      id="services"
      className={cn('about-clean bg-[#f0f1f5]', poppins.variable, spaceMono.variable)}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-6 sm:py-6 lg:px-12 lg:py-10 xl:px-16 xl:py-12">
        <div className="rounded-[32px] bg-white px-4 py-12 sm:rounded-[44px] sm:px-6 sm:py-16 lg:rounded-[56px] lg:px-10 lg:py-20 xl:rounded-[64px] xl:py-24">
          <div className="mx-auto w-full max-w-[920px]">
            <p className="text-[11px] leading-none font-medium tracking-[0.08em] text-[#70757f] uppercase sm:text-xs lg:text-[13px]">
              About Reachbloom · Services
            </p>

            <h2 className="mt-6 text-[clamp(1.5rem,3.05vw,2.65rem)] leading-[1.24] font-medium tracking-[-0.025em] text-[#868c96] sm:mt-7 lg:mt-9">
              <span className="font-semibold text-[#101216]">
                We’re Reachbloom Media. We make brands bloom.
              </span>{' '}
              From search to social, we turn attention into growth with strategy, creative
              and tech.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-6 xl:mt-20 xl:gap-7">
              {cards.map((card) => (
                <article
                  key={card.pill}
                  aria-label={card.label}
                  className={cn(
                    'flex min-h-[300px] flex-col rounded-[26px] p-6 sm:min-h-[340px] sm:rounded-[30px] sm:p-7 lg:min-h-[440px] lg:rounded-[32px] lg:p-9 xl:min-h-[500px] xl:rounded-[36px] xl:p-10',
                    card.surface,
                  )}
                >
                  <span className="inline-flex w-fit items-center justify-center rounded-full bg-[#0b0d10] px-4 py-2 text-sm leading-none font-semibold text-white sm:px-5 sm:py-2.5 sm:text-[15px] lg:text-base">
                    {card.pill}
                  </span>

                  <h3 className="mt-8 text-[clamp(1.65rem,2.7vw,2.5rem)] leading-[1.16] font-semibold tracking-[-0.025em] lg:mt-12 xl:mt-14">
                    {card.heading.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h3>

                  <div className="mt-auto flex items-center gap-2.5 pt-8 sm:gap-3 sm:pt-10">
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-[#0b0d10] text-white sm:size-9 lg:size-10"
                    >
                      <PlusIcon />
                    </span>
                    <p
                      className={cn(
                        'about-mono min-w-0 text-[10.5px] leading-[1.6] tracking-[0.05em] uppercase sm:text-xs sm:tracking-[0.06em] lg:text-[13px] xl:text-sm',
                        card.metaText,
                      )}
                    >
                      {card.meta}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
