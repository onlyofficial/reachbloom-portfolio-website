import Image from 'next/image'
import { poppins } from '@/lib/fonts'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

const team = [
  {
    name: 'Yash Chauhan',
    role: 'Founder & Client Lead',
    bio: 'Leads strategy, client relationships and the big-picture growth plan.',
    image: '/images/team-yash-halftone.webp',
  },
  {
    name: 'Utsav Jha',
    role: 'AI Engineer',
    bio: '6+ years in SEO and performance marketing. Former DRDO intern and builder of InterviewAI and Pariksha AI.',
    image: '/images/team-utsav-halftone.webp',
  },
  {
    name: 'Abhiraj Singh',
    role: 'Freelance Developer',
    bio: '4 years of SEO-optimised article writing. Full stack developer with 15+ projects for brands, agencies and NGOs.',
    image: '/images/team-abhiraj-halftone.webp',
  },
]

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className={cn('proof-clean bg-white text-[#101216]', poppins.variable)}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-12 lg:py-28 xl:px-16 xl:py-32">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h2
            id="team-title"
            className="max-w-[15em] text-[clamp(2.1rem,4.2vw,3.6rem)] leading-[1.14] font-medium tracking-[-0.035em] text-balance"
          >
            Meet the small team who make all this happen
          </h2>
          <p className="max-w-[340px] text-[15px] leading-[1.65] text-[#5b6270] lg:pb-2 lg:text-base">
            No layers, no hand-offs. You work directly with the people shaping the strategy
            and building the work.
          </p>
        </div>

        {/* Swipeable row on phones, three columns from `md`. */}
        <ul className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:mt-16 lg:gap-9">
          {team.map((member, index) => (
            <li key={member.name} className="w-[78%] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none">
              <Reveal delay={index * 100}>
                <Image
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  width={960}
                  height={1008}
                  className="h-auto w-full rounded-[16px] border border-[#e3e6ed] bg-[#fafaff]"
                />
                <h3 className="mt-5 text-lg leading-snug font-medium tracking-[-0.015em] lg:text-xl">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-[15px] leading-snug font-medium text-[#3b4352] lg:text-base">
                  {member.role}
                </p>
                <p className="mt-2.5 max-w-[360px] text-sm leading-[1.6] text-[#5b6270] lg:text-[15px]">
                  {member.bio}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
