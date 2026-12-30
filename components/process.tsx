import { Check } from './icons'
import { Reveal } from './reveal'
import { SectionLabel } from './section-label'

const steps = [
  {
    number: '01',
    title: 'Decode',
    copy: 'We dig into your market, offer, funnel and data to find the gap your competitors have left open.',
  },
  {
    number: '02',
    title: 'Design',
    copy: 'You get a focused roadmap across search, AI visibility, paid media and content — sequenced by impact.',
  },
  {
    number: '03',
    title: 'Deploy',
    copy: 'We write, shoot, build and launch in fast sprints, with creative and media working as one.',
  },
  {
    number: '04',
    title: 'Compound',
    copy: 'We measure what moves revenue, cut what does not and keep doubling down on the winners.',
  },
]

const assurances = [
  'Strategy + execution under one roof',
  'One dedicated point of contact',
  'Weekly progress updates',
  'Plain-English reporting',
]

export function Process() {
  return (
    <section id="process" className="bg-blue text-cream">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <SectionLabel
          index="04"
          label="How we work"
          note="(A clear path from chaos to compounding)"
          tone="blue"
        />

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-serif text-[clamp(2.7rem,5.6vw,5.4rem)] leading-[0.94] tracking-[-0.025em] text-cream">
              Four moves.
              <br />
              <span className="italic">Zero guesswork.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            <p className="text-base leading-relaxed text-cream">
              A clear, collaborative sprint from first call to compounding growth. You
              always know what we are doing, why it matters and what happens next.
            </p>
          </Reveal>
        </div>

        <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 80}>
              <li className="border-t border-cream/30 pt-5">
                <span
                  aria-hidden="true"
                  className="block font-serif text-6xl leading-none tracking-[-0.03em] text-cream sm:text-7xl"
                >
                  {step.number}
                </span>
                <h3 className="mt-5 font-serif text-3xl leading-none tracking-[-0.02em] text-cream">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-cream/90">
                  {step.copy}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-14 border-t border-cream/25 pt-6" delay={80}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {assurances.map((item) => (
              <li key={item} className="inline-flex items-center gap-2 text-sm font-medium text-cream">
                <Check className="size-4 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
