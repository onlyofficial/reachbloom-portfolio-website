import { poppins } from '@/lib/fonts'
import { defaultWhatsAppMessage, services, site, whatsappUrl } from '@/lib/site'
import { cn } from '@/lib/utils'
import { ArrowUpRight, BloomMark, InstagramIcon, WhatsAppIcon } from './icons'

const exploreLinks = [
  { label: 'What we do', href: '#services' },
  { label: 'Results', href: '#results' },
  { label: 'Proof of work', href: '#proof-of-work' },
  { label: 'The team', href: '#team' },
  { label: 'Start a project', href: '#contact' },
]

export function SiteFooter() {
  return (
    <footer className={cn('proof-clean relative -mt-px bg-[#f0f1f5] text-white', poppins.variable)}>
      <div className="mx-auto w-full max-w-[1440px] px-2 pb-2 sm:px-6 sm:pb-6 lg:px-12 xl:px-16">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#0b1220] px-5 sm:rounded-[36px] sm:px-10 lg:px-12">
          <div aria-hidden="true" className="contact-dots absolute inset-0 -z-10 opacity-50" />

          <div className="grid gap-12 py-12 sm:py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
            <div className="lg:col-span-6">
              <a
                href="#top"
                aria-label="Reachbloom Media — back to top"
                className="inline-flex items-center gap-2.5"
              >
                <BloomMark className="size-8 shrink-0" dotClassName="fill-[#7f95ff]" />
                <span className="font-serif text-[2rem] leading-none tracking-[-0.01em]">
                  Reachbloom
                  <span className="ml-0.5 align-super font-sans text-[0.6rem] font-medium tracking-normal text-white/60">
                    ®
                  </span>
                </span>
              </a>
              <p className="mt-7 text-[clamp(1.9rem,3.3vw,2.9rem)] leading-[1.1] font-semibold tracking-[-0.035em]">
                <span className="block">Reach further.</span>
                <span className="block text-[#8fa3ff]">Bloom louder.</span>
              </p>
              <p className="mt-4 max-w-sm text-[15px] leading-[1.65] text-white/70">
                A full-stack digital media agency for brands that would rather be remembered
                than merely seen.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <a
                  href={whatsappUrl(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-[13px] bg-[#2b4bff] px-4 text-sm font-semibold transition-colors duration-200 hover:bg-white hover:text-[#0b1220]"
                >
                  <WhatsAppIcon className="size-[18px]" />
                  WhatsApp
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-[13px] bg-white/10 px-4 text-sm font-medium transition-colors duration-200 hover:bg-white hover:text-[#0b1220]"
                >
                  <InstagramIcon className="size-[18px]" />
                  @{site.instagramHandle}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 lg:col-span-5 lg:col-start-8">
              <div>
                <p className="text-[15px] font-semibold">Explore</p>
                <ul className="mt-3">
                  {exploreLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="inline-block py-1.5 text-[15px] text-white/70 transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[15px] font-semibold">Services</p>
                <ul className="mt-3">
                  {services.map((service) => (
                    <li key={service.id}>
                      <a
                        href="#services"
                        className="inline-block py-1.5 text-[15px] leading-snug text-white/70 transition-colors duration-200 hover:text-white"
                      >
                        {service.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/12 py-6 text-[13px] text-white/65 lg:flex-row lg:items-center lg:justify-between">
            <p>© {new Date().getFullYear()} Reachbloom Media. All rights reserved.</p>
            <p>Managed by Yash Chauhan · Technical team: Abhiraj Singh &amp; Utsav Jha</p>
            <a
              href="#top"
              className="inline-flex w-fit items-center gap-1.5 transition-colors duration-200 hover:text-white"
            >
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
