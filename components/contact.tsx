'use client'

import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { poppins } from '@/lib/fonts'
import { cn } from '@/lib/utils'
import { defaultWhatsAppMessage, services, site, whatsappUrl } from '@/lib/site'
import {
  ArrowUpRight,
  BloomMark,
  Check,
  InstagramIcon,
  ServiceIcon,
  WhatsAppIcon,
} from './icons'
import { Reveal } from './reveal'

const greeting = "Hi Reachbloom Media! I'd like to talk about a project."

const budgets = [
  'Just exploring',
  'Under ₹25,000 / month',
  '₹25,000 – ₹75,000 / month',
  '₹75,000 – ₹2,00,000 / month',
  '₹2,00,000+ / month',
]

const timelines = [
  'As soon as possible',
  'In the next 1–2 months',
  'In 3+ months',
  'Just exploring',
]

const inputClasses =
  'mt-2 h-[52px] w-full rounded-[14px] border border-[#dfe2ea] bg-[#f8f9fc] px-4 text-[15px] text-[#101216] placeholder:text-[#6b7280] outline-none transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#c3c9d6] focus:border-[#2b4bff] focus:bg-white focus:ring-4 focus:ring-[#2b4bff]/12'

const labelClasses = 'block text-sm font-medium text-[#101216]'

function Optional({ children = 'optional' }: { children?: ReactNode }) {
  return <span className="font-normal text-[#6b7280]">({children})</span>
}

function SelectField({
  id,
  name,
  label,
  value,
  options,
  onChange,
}: {
  id: string
  name: string
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClasses}>
        {label} <Optional />
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(inputClasses, 'cursor-pointer appearance-none pr-11 [color-scheme:light]')}
        >
          <option value="">Not sure yet</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-[18px] size-4 text-[#5b6270]"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </div>
    </div>
  )
}

export function Contact() {
  const uid = useId()
  const nameRef = useRef<HTMLInputElement>(null)

  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [budget, setBudget] = useState('')
  const [timeline, setTimeline] = useState('')
  const [message, setMessage] = useState('')
  const [notice, setNotice] = useState<{ tone: 'error' | 'info'; text: string } | null>(null)

  const nameHasError = notice?.tone === 'error'

  // The live preview and the message that gets sent are built from the same details.
  const details = [
    { label: 'Name', value: name.trim().slice(0, 80) },
    { label: 'Brand / website', value: brand.trim().slice(0, 120) },
    {
      label: 'Services',
      value: selected.length > 0 ? selected.join(', ') : 'Not sure yet — happy to discuss',
    },
    { label: 'Monthly budget', value: budget || 'Not sure yet' },
    { label: 'Timeline', value: timeline },
    { label: 'About the project', value: message.trim().slice(0, 800) },
  ].filter((detail) => detail.value || detail.label === 'Name')

  function toggleService(label: string) {
    setSelected((previous) =>
      previous.includes(label)
        ? previous.filter((item) => item !== label)
        : [...previous, label],
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!name.trim()) {
      setNotice({
        tone: 'error',
        text: 'Please add your name so we know who we are talking to.',
      })
      nameRef.current?.focus()
      return
    }

    setNotice({
      tone: 'info',
      text: 'Opening WhatsApp with your brief ready to send…',
    })

    const link = document.createElement('a')
    link.href = whatsappUrl(
      [greeting, '', ...details.map(({ label, value }) => `${label}: ${value}`)].join('\n'),
    )
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={cn('proof-clean bg-[#f0f1f5] text-[#101216]', poppins.variable)}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-24 xl:px-16 xl:py-28">
        <Reveal>
          <div className="grid rounded-[28px] bg-white p-2 shadow-[0_24px_70px_-30px_rgba(11,18,32,0.28)] sm:rounded-[36px] sm:p-3 lg:grid-cols-12">
            <div className="relative isolate flex flex-col overflow-hidden rounded-[22px] bg-[#2b4bff] p-6 text-white sm:rounded-[26px] sm:p-9 lg:col-span-5 lg:p-10">
              <div aria-hidden="true" className="contact-dots absolute inset-0 -z-10" />

              <h2
                id="contact-title"
                className="text-[clamp(2rem,3.3vw,2.9rem)] leading-[1.1] font-semibold tracking-[-0.035em] text-balance"
              >
                Let’s grow your brand together.
              </h2>
              <p className="mt-4 max-w-[380px] text-[15px] leading-[1.65] text-white/90">
                Tell us what you’re building and where you’re stuck. We’ll come back with a
                clear view of where we’d start.
              </p>

              {/* Live preview of the message the form will open in WhatsApp. */}
              <div aria-hidden="true" className="my-10 hidden flex-1 flex-col justify-center lg:flex">
                <div className="overflow-hidden rounded-[20px] bg-white text-[#101216] shadow-[0_24px_50px_-20px_rgba(6,11,24,0.55)]">
                  <div className="flex items-center gap-3 border-b border-[#e9ebf1] px-4 py-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#0b1220] text-white">
                      <BloomMark className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm leading-tight font-semibold">
                        {site.name}
                      </span>
                      <span className="mt-0.5 block text-xs leading-tight text-[#5b6270]">
                        Your message, as you type
                      </span>
                    </span>
                  </div>
                  <div className="flex h-[340px] flex-col xl:h-[300px] bg-[#eef1fb] p-4">
                    <div className="ml-auto max-h-full w-[92%] overflow-hidden rounded-[16px] rounded-tr-[4px] bg-white px-4 py-3 text-[13px] leading-[1.5] shadow-[0_1px_2px_rgba(16,18,22,0.08)]">
                      <p>{greeting}</p>
                      <dl className="mt-2 space-y-1">
                        {details.map((detail) => (
                          <div key={detail.label} className="line-clamp-3 break-words">
                            <dt className="inline text-[#5b6270]">{detail.label}: </dt>
                            <dd className="inline font-medium">{detail.value || '…'}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-1 xl:grid-cols-2">
                {[
                  {
                    label: 'WhatsApp',
                    value: site.phoneDisplay,
                    href: whatsappUrl(defaultWhatsAppMessage),
                    icon: <WhatsAppIcon className="size-5" />,
                  },
                  {
                    label: 'Instagram',
                    value: `@${site.instagramHandle}`,
                    href: site.instagramUrl,
                    icon: <InstagramIcon className="size-5" />,
                  },
                ].map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-[16px] bg-[#1b36df] p-3 transition-colors duration-200 hover:bg-[#0b1220] focus-visible:outline-white"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-[11px] bg-white text-[#2b4bff]">
                      {channel.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-white/85">{channel.label}</span>
                      <span className="block truncate text-sm font-semibold">{channel.value}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Project brief"
              className="px-4 py-8 sm:px-8 sm:py-10 lg:col-span-7 lg:px-10 xl:px-14 xl:py-12"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-2xl font-semibold tracking-[-0.025em]">Project brief</h3>
                <p className="text-sm text-[#5b6270]">Takes under a minute</p>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-name`} className={labelClasses}>
                    Your name <span className="text-[#c8320f]">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id={`${uid}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={80}
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value)
                      if (nameHasError) setNotice(null)
                    }}
                    placeholder="Aarav Sharma"
                    aria-invalid={nameHasError}
                    aria-describedby={nameHasError ? `${uid}-name-error` : undefined}
                    className={cn(
                      inputClasses,
                      nameHasError &&
                        'border-[#c8320f] focus:border-[#c8320f] focus:ring-[#c8320f]/12',
                    )}
                  />
                  {nameHasError ? (
                    <p id={`${uid}-name-error`} role="alert" className="mt-2 text-sm text-[#c8320f]">
                      {notice?.text}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor={`${uid}-brand`} className={labelClasses}>
                    Brand or website <Optional />
                  </label>
                  <input
                    id={`${uid}-brand`}
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    maxLength={120}
                    value={brand}
                    onChange={(event) => setBrand(event.target.value)}
                    placeholder="acme.com"
                    className={inputClasses}
                  />
                </div>
              </div>

              <fieldset className="mt-7">
                <legend className={labelClasses}>
                  What do you need help with? <Optional>pick any</Optional>
                </legend>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {services.map((service) => {
                    const isSelected = selected.includes(service.name)
                    return (
                      <button
                        key={service.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleService(service.name)}
                        className={cn(
                          'inline-flex min-h-11 items-center gap-2 rounded-[13px] border px-3.5 py-2 text-sm font-medium transition-colors duration-200',
                          isSelected
                            ? 'border-[#2b4bff] bg-[#2b4bff] text-white'
                            : 'border-[#dfe2ea] bg-white text-[#3b4352] hover:border-[#2b4bff] hover:bg-[#f3f5ff]',
                        )}
                      >
                        {isSelected ? (
                          <Check className="size-[18px] shrink-0" />
                        ) : (
                          <ServiceIcon
                            name={service.icon}
                            className="size-[18px] shrink-0 text-[#2b4bff]"
                          />
                        )}
                        {service.name}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <SelectField
                  id={`${uid}-budget`}
                  name="budget"
                  label="Monthly budget"
                  value={budget}
                  options={budgets}
                  onChange={setBudget}
                />
                <SelectField
                  id={`${uid}-timeline`}
                  name="timeline"
                  label="Timeline"
                  value={timeline}
                  options={timelines}
                  onChange={setTimeline}
                />
              </div>

              <div className="mt-7">
                <label htmlFor={`${uid}-message`} className={labelClasses}>
                  What are you trying to grow? <Optional />
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={4}
                  maxLength={800}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Your brand, your goal and anything we should know."
                  className={cn(inputClasses, 'h-auto min-h-[120px] resize-y py-3.5 leading-relaxed')}
                />
              </div>

              <button
                type="submit"
                className="group mt-7 flex h-14 w-full items-center justify-center gap-2.5 rounded-[16px] bg-[#0b1220] px-4 text-[15px] whitespace-nowrap sm:gap-3 sm:text-base font-semibold text-white transition-colors duration-200 hover:bg-[#2b4bff]"
              >
                <WhatsAppIcon className="size-5" />
                Send brief on WhatsApp
                <ArrowUpRight className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <p role="status" className="mt-3.5 text-center text-sm leading-relaxed text-[#5b6270]">
                {notice?.tone === 'info'
                  ? notice.text
                  : 'Opens WhatsApp with your brief filled in. Nothing is sent until you press send there.'}
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
