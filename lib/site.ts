export const site = {
  name: 'Reachbloom Media',
  wordmark: 'Reachbloom',
  tagline: 'Reach further. Bloom louder.',
  phoneDisplay: '+91 72820 51864',
  whatsappNumber: '917282051864',
  instagramHandle: 'reachbloompvt',
  instagramUrl: 'https://www.instagram.com/reachbloompvt/',
} as const

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const defaultWhatsAppMessage =
  "Hi Reachbloom Media! I'd like to talk about growing my brand."

export type ServiceTone = 'blue' | 'coral' | 'cream'

export type ServiceIconName =
  | 'search'
  | 'spark'
  | 'answer'
  | 'stack'
  | 'target'
  | 'play'
  | 'grid'

export type Service = {
  id: string
  index: string
  name: string
  fullName: string
  icon: ServiceIconName
  tone: ServiceTone
  description: string
  deliverables: string[]
  tagline: string
}

export const services: Service[] = [
  {
    id: 'seo',
    index: '01',
    name: 'SEO',
    fullName: 'Search Engine Optimization',
    icon: 'search',
    tone: 'blue',
    description:
      'Own the searches that matter. We combine technical fixes, intent-led content and steady authority building so the right people find you first — and keep finding you.',
    deliverables: [
      'Technical SEO audit',
      'Keyword & intent map',
      'On-page optimization',
      'Content strategy & briefs',
      'Authority & link building',
    ],
    tagline: 'Built for compounding organic growth',
  },
  {
    id: 'geo',
    index: '02',
    name: 'GEO',
    fullName: 'Generative Engine Optimization',
    icon: 'spark',
    tone: 'coral',
    description:
      'AI assistants are the new front page. We shape your content, entities and citations so tools like ChatGPT, Gemini and Perplexity know when — and how — to recommend you.',
    deliverables: [
      'AI visibility audit',
      'Entity & brand positioning',
      'Citation-ready content',
      'Structured data & schema',
      'Share-of-answer tracking',
    ],
    tagline: 'Show up in the answers, not just the links',
  },
  {
    id: 'aeo',
    index: '03',
    name: 'AEO',
    fullName: 'Answer Engine Optimization',
    icon: 'answer',
    tone: 'cream',
    description:
      'Win the answer, not just the click. We structure your pages around real questions so you capture featured snippets, People Also Ask, voice results and zero-click moments across search.',
    deliverables: [
      'Question & intent research',
      'Snippet-ready formatting',
      'FAQ & comparison content',
      'Schema markup',
      'Voice & local answer optimization',
    ],
    tagline: 'Be the answer people hear and see',
  },
  {
    id: 'meta-ads',
    index: '04',
    name: 'Meta Ads',
    fullName: 'Instagram & Facebook Advertising',
    icon: 'stack',
    tone: 'blue',
    description:
      'Scroll-stopping creative meets sharp media buying. We plan, produce and optimize Instagram and Facebook campaigns that find your buyer, test ideas fast and scale what proves itself.',
    deliverables: [
      'Offer & funnel strategy',
      'Ad creative & production',
      'Campaign build & tracking',
      'Audience testing & iteration',
      'Scaling & clear reporting',
    ],
    tagline: 'Creative that converts, not just collects likes',
  },
  {
    id: 'google-ads',
    index: '05',
    name: 'Google Ads',
    fullName: 'Search, PMax & YouTube Advertising',
    icon: 'target',
    tone: 'coral',
    description:
      'Meet demand at the exact moment it appears. From Search to Performance Max, YouTube and remarketing, we build campaigns that spend with intent and turn clicks into enquiries.',
    deliverables: [
      'Keyword & competitor research',
      'Search, PMax & YouTube campaigns',
      'Conversion tracking setup',
      'Landing page recommendations',
      'Bid & budget optimization',
    ],
    tagline: 'Capture intent while it is hot',
  },
  {
    id: 'video',
    index: '06',
    name: 'Video Production',
    fullName: 'Brand Films, Reels & Ad Creative',
    icon: 'play',
    tone: 'cream',
    description:
      'From the first idea to the final cut. We create reels, brand films, product videos and performance ad creative that look premium, sound sharp and are built to hold attention.',
    deliverables: [
      'Concept, scripting & storyboards',
      'Shoot direction & production',
      'Short-form reels & edits',
      'Brand films & product videos',
      'Motion graphics & sound',
    ],
    tagline: 'Made to stop thumbs and stay remembered',
  },
  {
    id: 'social',
    index: '07',
    name: 'Social Media Management',
    fullName: 'Strategy, Content & Community',
    icon: 'grid',
    tone: 'blue',
    description:
      'A consistent, on-brand presence — without the chaos. We handle strategy, calendars, content and community so your feed builds trust, sparks conversations and stays top of mind.',
    deliverables: [
      'Channel strategy & content calendar',
      'Design, copywriting & reels',
      'Scheduling & publishing',
      'Community management',
      'Monthly insights & iteration',
    ],
    tagline: 'A feed that works as hard as you do',
  },
]
