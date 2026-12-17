import { cn } from '../../lib/cn.js'

// Big numeral + caption. Used on the black stats slab and inside case cards.
export default function Stat({ value, label, note, dark = false, className }) {
  return (
    <div className={className}>
      <div
        className={cn(
          'font-display text-3xl font-extrabold leading-none tracking-[-0.03em] sm:text-4xl lg:text-5xl',
          dark ? 'text-paper' : 'text-ink',
        )}
      >
        {value}
      </div>
      <div
        className={cn(
          'mt-3 text-[11px] font-bold uppercase tracking-[0.16em]',
          dark ? 'text-paper/60' : 'text-graphite',
        )}
      >
        {label}
      </div>
      {note ? (
        <p className={cn('mt-2 text-sm', dark ? 'text-paper/50' : 'text-graphite')}>{note}</p>
      ) : null}
    </div>
  )
}
