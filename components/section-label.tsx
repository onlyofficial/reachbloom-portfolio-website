import { cn } from '@/lib/utils'

const tones = {
  dark: 'border-cream/10 text-cream/50',
  light: 'border-ink/10 text-ink/50',
  blue: 'border-cream/25 text-cream',
} as const

export function SectionLabel({
  index,
  label,
  note,
  tone = 'dark',
}: {
  index: string
  label: string
  note?: string
  tone?: keyof typeof tones
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-4 border-b pb-5 text-[10px] font-medium uppercase tracking-[0.2em] sm:text-[11px]',
        tones[tone],
      )}
    >
      <span>
        {index} — {label}
      </span>
      {note ? <span className="hidden text-right sm:inline">{note}</span> : null}
    </div>
  )
}
