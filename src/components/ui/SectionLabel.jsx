import { cn } from '../../lib/cn.js'

// `01 — УСЛУГИ`: the numbered section marker repeated across every page.
export default function SectionLabel({ number, label, dark = false, className }) {
  return (
    <div className={cn('flex items-baseline gap-3', className)}>
      {number ? (
        <span
          className={cn(
            'font-display text-xs font-extrabold tracking-[0.14em]',
            dark ? 'text-lilac' : 'text-primary',
          )}
        >
          {number}
        </span>
      ) : null}
      {number && label ? (
        <span aria-hidden="true" className={cn('h-px w-6 self-center', dark ? 'bg-paper/40' : 'bg-ink/30')} />
      ) : null}
      <span
        className={cn(
          'text-[11px] font-bold uppercase tracking-[0.2em]',
          dark ? 'text-paper/70' : 'text-graphite',
        )}
      >
        {label}
      </span>
    </div>
  )
}
