import { cn } from '../../lib/cn.js'
import SectionLabel from './SectionLabel.jsx'

// Editorial section header: hairline rule, numbered marker, oversized title in
// 7 columns, lead + action in the remaining 5.
export default function SectionHeading({ number, label, title, lead, action, dark = false, className }) {
  return (
    <div className={cn('border-t-2 pt-5', dark ? 'border-paper/25' : 'border-ink', className)}>
      <SectionLabel number={number} label={label} dark={dark} />
      <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:gap-10">
        <h2
          className={cn(
            'font-display text-[26px] font-bold leading-[1.04] sm:text-4xl lg:col-span-7 lg:text-[44px]',
            dark ? 'text-paper' : 'text-ink',
          )}
        >
          {title}
        </h2>
        {lead || action ? (
          <div className="lg:col-span-5 lg:pt-2">
            {lead ? (
              <p className={cn('text-[17px] leading-relaxed', dark ? 'text-paper/70' : 'text-graphite')}>{lead}</p>
            ) : null}
            {action ? <div className="mt-5">{action}</div> : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}
