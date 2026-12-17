import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, site } from '../../data/site.js'
import Button from '../ui/Button.jsx'
import { cn } from '../../lib/cn.js'

function Wordmark({ onClick, className }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${site.name} — на главную`}
      className={cn('group flex items-center gap-2', className)}
    >
      <span className="font-display text-[22px] font-extrabold tracking-[-0.04em] text-ink">M24</span>
      <span
        aria-hidden="true"
        className="h-4 w-1.5 -skew-x-12 bg-primary transition-transform duration-200 group-hover:scale-y-125"
      />
      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-graphite">Media</span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-paper"
      >
        Перейти к содержимому
      </a>

      <div className="bg-ink text-paper">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <p className="truncate text-[10px] font-bold uppercase tracking-[0.18em]">
            Онлайн-агентство · вся Беларусь
          </p>
          <p className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-paper/60 md:block">
            Официально по договору · еженедельный отчёт
          </p>
          <a
            href={site.phoneHref}
            className="shrink-0 text-[11px] font-bold tracking-wide transition-colors hover:text-lilac"
          >
            {site.phone}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
          <Wordmark />

          <nav aria-label="Основная навигация" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-sm font-semibold transition-colors hover:text-primary',
                    isActive ? 'text-primary' : 'text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -bottom-0.5 left-0 h-0.5 bg-primary transition-all duration-200',
                        isActive ? 'w-full' : 'w-0',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button to="/contacts" className="hidden sm:inline-flex">
              Оставить заявку
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Открыть меню"
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-lilac lg:hidden"
            >
              <span aria-hidden="true" className="block h-0.5 w-5 bg-current" />
              <span aria-hidden="true" className="block h-0.5 w-5 bg-current" />
              <span aria-hidden="true" className="block h-0.5 w-3 bg-current" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div id="mobile-menu" className="fixed inset-0 z-[70] flex flex-col bg-paper lg:hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Wordmark onClick={() => setOpen(false)} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Закрыть меню"
              className="flex h-10 w-10 items-center justify-center border border-ink/20 text-xl leading-none text-ink transition-colors hover:border-ink hover:bg-lilac"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <nav aria-label="Мобильная навигация" className="flex-1 overflow-y-auto px-5">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-baseline justify-between border-b border-line py-4 transition-colors',
                    isActive ? 'text-primary' : 'text-ink hover:text-primary',
                  )
                }
              >
                <span className="font-display text-[22px] font-bold">{link.label}</span>
                <span className="text-[11px] font-bold tracking-[0.18em] text-graphite">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-line bg-surface p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-graphite">Связаться напрямую</p>
            <a href={site.phoneHref} className="mt-2 block font-display text-xl font-bold text-ink hover:text-primary">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="mt-1 block text-sm font-semibold text-graphite hover:text-primary">
              {site.email}
            </a>
            <a
              href={site.telegram.href}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-1 block text-sm font-semibold text-graphite hover:text-primary"
            >
              {site.telegram.label}
            </a>
            <a
              href={site.viber.href}
              className="mt-1 block text-sm font-semibold text-graphite hover:text-primary"
            >
              {site.viber.label}
            </a>
            <Button to="/contacts" size="lg" arrow className="mt-4 w-full">
              Оставить заявку
            </Button>
          </div>
        </div>
      ) : null}
    </>
  )
}
