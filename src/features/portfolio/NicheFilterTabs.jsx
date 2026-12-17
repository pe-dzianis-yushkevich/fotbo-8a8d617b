import { cn } from '../../lib/cn.js'
import Container from '../../components/ui/Container.jsx'

// Underline tabs for the portfolio — deliberately different from the rounded
// chips of the cases archive, so the two archives do not read as one page.
export default function NicheFilterTabs({ options, active, onChange }) {
  return (
    <div className="border-y border-line bg-paper">
      <Container className="flex items-center justify-between gap-6">
        <div
          role="group"
          aria-label="Фильтр проектов по нише"
          className="-mx-5 flex snap-x gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
        >
          {options.map((option) => {
            const isActive = option.value === active
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange(option.value)}
                className={cn(
                  'relative shrink-0 snap-start whitespace-nowrap px-4 py-4 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors duration-200',
                  isActive ? 'text-ink' : 'text-graphite hover:text-ink',
                )}
              >
                {option.label}
                <span
                  className={cn(
                    'ml-1.5 text-[10px] tabular-nums',
                    isActive ? 'text-primary' : 'text-graphite/60',
                  )}
                >
                  {option.count}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 -bottom-px h-0.5 bg-primary transition-transform duration-200',
                    isActive ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </button>
            )
          })}
        </div>

        <p className="hidden shrink-0 text-[11px] font-bold uppercase tracking-[0.16em] text-graphite lg:block">
          Сайты под ключ · Беларусь
        </p>
      </Container>
    </div>
  )
}
