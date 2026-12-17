import { cn } from '../../lib/cn.js'

const tones = {
  lilac: 'bg-lilac text-primary-deep',
  outline: 'border border-ink/15 text-graphite',
  ink: 'bg-ink text-paper',
  paper: 'bg-paper/10 text-paper',
  violet: 'bg-primary text-paper',
}

// Small uppercase pill for niches, platforms and statuses.
export default function Tag({ children, tone = 'lilac', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]',
        tones[tone] || tones.lilac,
        className,
      )}
    >
      {children}
    </span>
  )
}
