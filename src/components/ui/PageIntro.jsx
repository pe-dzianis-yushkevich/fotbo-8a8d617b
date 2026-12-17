import { cn } from '../../lib/cn.js'
import Container from './Container.jsx'
import SectionLabel from './SectionLabel.jsx'

// Shared page opener (services, cases, portfolio, about, contacts): numbered
// marker, oversized headline, lead column, optional meta list on hairlines and
// an oversized outlined numeral bleeding off the right edge.
export default function PageIntro({ number, label, title, lead, meta, action, numeral, className }) {
  return (
    <section className={cn('relative overflow-hidden border-b border-line bg-paper', className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] hairline-grid lg:block"
      />
      {numeral ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 bottom-[-2.2rem] hidden select-none font-display text-[10rem] font-extrabold leading-none outline-ink lg:block"
        >
          {numeral}
        </span>
      ) : null}
      <Container className="relative py-12 sm:py-14 lg:py-20">
        <SectionLabel number={number} label={label} />
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <h1 className="font-display text-[30px] font-extrabold leading-[1.02] text-ink sm:text-5xl lg:col-span-8 lg:text-[58px]">
            {title}
          </h1>
          <div className="lg:col-span-4">
            {lead ? <p className="text-[17px] leading-relaxed text-graphite">{lead}</p> : null}
            {meta && meta.length ? (
              <dl className="mt-6 border-t border-line">
                {meta.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 text-sm"
                  >
                    <dt className="text-graphite">{item.label}</dt>
                    <dd className="font-semibold text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {action ? <div className="mt-6">{action}</div> : null}
          </div>
        </div>
      </Container>
    </section>
  )
}
