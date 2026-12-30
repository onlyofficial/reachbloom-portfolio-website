import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionLabel } from './section-label'

const cards = [
  {
    index: '01',
    tag: 'Discover',
    title: 'Get found.',
    copy: 'Be the first name that appears when your next customer searches, asks an AI assistant or compares options.',
    channels: ['SEO', 'GEO', 'AEO', 'Google Ads'],
    image: '/images/pillar-discover.webp',
    alt: 'Cobalt-blue glass magnifying lenses with a coral cube on a warm cream set',
  },
  {
    index: '02',
    tag: 'Desire',
    title: 'Get wanted.',
    copy: 'Stop the scroll with sharp creative and offers people actually care about — then make the next step feel effortless.',
    channels: ['Meta Ads', 'Video Production'],
    image: '/images/pillar-desire.webp',
    alt: 'A glossy coral starburst sculpture wrapped in a cobalt-blue ribbon',
  },
  {
    index: '03',
    tag: 'Decide',
    title: 'Get chosen.',
    copy: 'Stay present with content that builds trust, and turn that familiarity into enquiries, orders and loyalty.',
    channels: ['Social Media', 'Video', 'Community'],
    image: '/images/pillar-chosen.webp',
    alt: 'A glossy cobalt arrow rising through coral rings on a pedestal',
  },
]

export function Pillars() {
  return (
    <section id="approach" className="bg-cream text-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <SectionLabel
          index="03"
          label="The growth arc"
          note="(Found. Wanted. Chosen.)"
          tone="light"
        />

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-serif text-[clamp(2.7rem,5.6vw,5.4rem)] leading-[0.94] tracking-[-0.025em] text-ink">
              From first search to{' '}
              <span className="italic text-blue">final click.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            <p className="text-base leading-relaxed text-ink/70">
              People rarely buy the first time they meet you. Our job is to make every stop
              along the way — search, feed, inbox, site — feel like the same clear,
              confident brand.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-5 md:pb-10 lg:gap-6">
          {cards.map((card, index) => (
            <Reveal
              key={card.index}
              delay={index * 100}
              className={cn(index === 1 && 'md:translate-y-10')}
            >
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-cream-2">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 768px) 31vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/85 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-md">
                    <span className="text-coral">{card.index}</span>
                    {card.tag}
                  </div>
                </div>

                <div className="mt-5 flex items-baseline gap-4">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-blue">
                    {card.index}
                  </span>
                  <h3 className="font-serif text-[2.5rem] leading-none tracking-[-0.02em] text-ink lg:text-[2.9rem]">
                    {card.title}
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{card.copy}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Channels for ${card.title}`}>
                  {card.channels.map((channel) => (
                    <li
                      key={channel}
                      className="rounded-full border border-ink/15 px-3 py-1 text-[11px] font-medium text-ink/75"
                    >
                      {channel}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
