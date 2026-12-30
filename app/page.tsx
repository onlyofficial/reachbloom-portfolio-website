import { AboutServices } from '@/components/about-services'
import { Contact } from '@/components/contact'
import { Hero } from '@/components/hero'
import { ProofNumbers } from '@/components/proof-numbers'
import { ProofOfWork } from '@/components/proof-of-work'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Team } from '@/components/team'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <AboutServices />
        <ProofNumbers />
        <ProofOfWork />
        <Team />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
