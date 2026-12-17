import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn.js'
import Tag from '../../components/ui/Tag.jsx'

// One case in the archive. The detail opens in place (parent keeps a single
// open slug), so nothing here is a dead link: the button really expands the
// challenge, the solution and the client quote.
export default function CaseCard({ item, index, open, onToggle, serviceTitles = {} }) {
  return (
    <article
      className={cn(
        'group flex h-full flex-col border bg-paper transition-colors duration-200',
        open ? 'border-ink' : 'border-line hover:border-ink/40',
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <img
          src={item.coverImage}
          alt={item.client}
          width={940}
          height={588}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        <span className="absolute left-0 top-0 bg-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-paper">
          {item.niche}
        </span>
        <span className="absolute bottom-0 right-0 bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-paper">
          {item.period}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-xs font-extrabold tabular-nums text-primary">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p className="truncate text-[11px] font-bold uppercase tracking-[0.14em] text-graphite">{item.client}</p>
        </div>

        <h3 className="mt-3 font-display text-[20px] font-bold leading-[1.18] text-ink sm:text-[23px]">{item.title}</h3>

        <div className="mt-5 grid grid-cols-3 divide-x divide-line border-y border-line">
          {item.results.slice(0, 3).map((result) => (
            <div key={result.metric} className="py-3 pl-3 first:pl-0">
              <p className="font-display text-[17px] font-extrabold leading-none text-primary-deep sm:text-xl">
                {result.value}
              </p>
              <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-ink">{result.metric}</p>
              <p className="mt-1 text-[11px] leading-snug text-graphite">{result.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {item.serviceSlugs.slice(0, 2).map((slug) => (
              <Tag key={slug} tone="outline">
                {serviceTitles[slug] || slug}
              </Tag>
            ))}
          </div>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            className="inline-flex items-center gap-2 text-[13px] font-bold text-ink transition-colors hover:text-primary"
          >
            {open ? 'Свернуть' : 'Читать кейс'}
            <span
              aria-hidden="true"
              className={cn('transition-transform duration-200', open ? 'rotate-180' : 'group-hover:translate-y-0.5')}
            >
              ↓
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-dashed border-ink/25 bg-surface p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Задача</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/85">{item.challenge}</p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Что сделали</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/85">{item.solution}</p>
            </div>
          </div>

          {item.quote ? (
            <blockquote className="mt-5 border-l-2 border-primary pl-4 text-[15px] leading-relaxed text-ink">
              {item.quote}
            </blockquote>
          ) : null}

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-graphite">Услуги в кейсе:</span>
            {item.serviceSlugs.map((slug) => (
              <Link
                key={slug}
                to={`/services/${slug}`}
                className="text-[13px] font-bold text-ink underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary"
              >
                {serviceTitles[slug] || slug}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  )
}
