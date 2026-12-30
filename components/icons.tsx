import type { SVGProps } from 'react'
import type { ServiceIconName } from '@/lib/site'

type IconProps = SVGProps<SVGSVGElement>

const strokeProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

export function ArrowUpRight({ className, ...props }: IconProps) {
  return (
    <svg {...strokeProps} className={className} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

export function ArrowDown({ className, ...props }: IconProps) {
  return (
    <svg {...strokeProps} className={className} {...props}>
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  )
}

export function Check({ className, ...props }: IconProps) {
  return (
    <svg {...strokeProps} className={className} {...props}>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </svg>
  )
}

export function MenuIcon({ className, ...props }: IconProps) {
  return (
    <svg {...strokeProps} className={className} {...props}>
      <path d="M4 8h16" />
      <path d="M4 16h16" />
    </svg>
  )
}

export function CloseIcon({ className, ...props }: IconProps) {
  return (
    <svg {...strokeProps} className={className} {...props}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </svg>
  )
}

export function WhatsAppIcon({ className, ...props }: IconProps) {
  return (
    <svg {...strokeProps} className={className} {...props}>
      <path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4l-4.6 1.5 1.5-4.6a8.4 8.4 0 1 1 15.5-4.3Z" />
      <path d="M9 8.7c.2-.3.5-.3.7-.3h.4c.1 0 .3 0 .4.3l.7 1.7c.1.2 0 .4-.1.5l-.5.6c-.1.2-.1.3 0 .5.5.8 1.2 1.5 2 2 .2.1.4.1.5-.1l.6-.6c.2-.2.3-.2.5-.1l1.7.8c.2.1.3.2.3.4 0 .5-.2 1.1-.7 1.5-.5.4-1.2.5-2 .4-1.1-.2-2.6-1-3.8-2.1-1-1-1.7-2.1-2-3.1-.2-.8-.1-1.5.3-2Z" />
    </svg>
  )
}

export function InstagramIcon({ className, ...props }: IconProps) {
  return (
    <svg {...strokeProps} className={className} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function BloomMark({
  className,
  dotClassName = 'fill-coral',
}: {
  className?: string
  dotClassName?: string
}) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M16 15.4C11.6 12.5 10.7 6.6 16 2.2c5.3 4.4 4.4 10.3 0 13.2Z" />
        <path d="M16.6 16c2.9-4.4 8.8-5.3 13.2 0-4.4 5.3-10.3 4.4-13.2 0Z" />
        <path d="M16 16.6c4.4 2.9 5.3 8.8 0 13.2-5.3-4.4-4.4-10.3 0-13.2Z" />
        <path d="M15.4 16c-2.9 4.4-8.8 5.3-13.2 0 4.4-5.3 10.3-4.4 13.2 0Z" />
      </g>
      <circle cx="16" cy="16" r="2.6" className={dotClassName} />
    </svg>
  )
}

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName
  className?: string
}) {
  return (
    <svg {...strokeProps} className={className}>
      {name === 'search' && (
        <>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </>
      )}
      {name === 'spark' && (
        <>
          <path d="M12 3.5c.7 4.6 2.9 6.8 7.5 7.5-4.6.7-6.8 2.9-7.5 7.5-.7-4.6-2.9-6.8-7.5-7.5 4.6-.7 6.8-2.9 7.5-7.5Z" />
          <path d="M18.4 16.4c.3 1.7 1.1 2.5 2.8 2.8-1.7.3-2.5 1.1-2.8 2.8-.3-1.7-1.1-2.5-2.8-2.8 1.7-.3 2.5-1.1 2.8-2.8Z" />
        </>
      )}
      {name === 'answer' && (
        <>
          <path d="M4.5 5.5h15v10.5H11l-4.5 3.5v-3.5h-2V5.5Z" />
          <path d="M8.5 9.5h7" />
          <path d="M8.5 12.5h4.5" />
        </>
      )}
      {name === 'stack' && (
        <>
          <rect x="4" y="4" width="10" height="10" rx="2.5" />
          <rect x="10" y="10" width="10" height="10" rx="2.5" />
        </>
      )}
      {name === 'target' && (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
        </>
      )}
      {name === 'play' && (
        <>
          <rect x="3.5" y="5" width="17" height="14" rx="3" />
          <path d="m10.2 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
        </>
      )}
      {name === 'grid' && (
        <>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
        </>
      )}
    </svg>
  )
}
