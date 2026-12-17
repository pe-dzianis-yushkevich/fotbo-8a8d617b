import { cn } from '../../lib/cn.js'

// Seamless marquee of client niches. The list is duplicated once and the track
// translates -50%, so the loop has no visible seam. Pauses on hover.
export default function Ticker({ items, tone = 'violet', className }) {
  const row = [...items, ...items]
  const violet = tone === 'violet'

  return (
    <div
      className={cn(
        'overflow-hidden border-y',
        violet ? 'border-primary bg-primary text-paper' : 'border-line bg-paper text-ink',
        className,
      )}
    >
      <div className="ticker-track py-3.5">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-5 whitespace-nowrap px-5 text-[11px] font-bold uppercase tracking-[0.24em]"
          >
            {item}
            <span aria-hidden="true" className="block h-1.5 w-1.5 rotate-45 bg-current opacity-50" />
          </span>
        ))}
      </div>
    </div>
  )
}
