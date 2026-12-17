import { cn } from '../../lib/cn.js'
import Container from '../../components/ui/Container.jsx'

// Niche filter for the cases archive. The parent owns the active value, so a
// click re-renders the list instantly — no reload, no URL change.
export default function CaseFilters({ options, active, onChange, total, shown }) {
  return (
    <div className="border-b border-line bg-surface">
      <Container className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="flex shrink-0 items-center gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-graphite">Фильтр по нише</span>
          <span aria-hidden="true" className="hidden h-px w-8 bg-ink/20 lg:block" />
        </div>

        <div
          role="group"
          aria-label="Фильтр кейсов по нише"
          className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {options.map((option) => {
            const isActive = option.value === active
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onChange(option.value)}
                aria-pressed={isActive}
                className={cn(
                  'inline-flex shrink-0 snap-start items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-bold transition-colors duration-200',
                  isActive
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/15 bg-paper text-graphite hover:border-ink/40 hover:text-ink',
                )}
              >
                <span>{option.label}</span>
                <span
                  className={cn(
                    'text-[10px] tabular-nums transition-colors',
                    isActive ? 'text-paper/60' : 'text-graphite/60',
                  )}
                >
                  {option.count}
                </span>
              </button>
            )
          })}
        </div>

        <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.16em] text-graphite">
          Показано <span className="tabular-nums text-ink">{shown}</span> из{' '}
          <span className="tabular-nums">{total}</span>
        </p>
      </Container>
    </div>
  )
}
