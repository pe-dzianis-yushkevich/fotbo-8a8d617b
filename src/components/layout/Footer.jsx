import { Link } from 'react-router-dom'
import { navLinks, servicesNav, site } from '../../data/site.js'
import Container from '../ui/Container.jsx'
import Button from '../ui/Button.jsx'

const linkClass = 'text-sm text-paper/70 transition-colors hover:text-lilac'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-paper">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-10 border-b border-paper/15 pb-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lilac">Готовы начать</p>
            <h2 className="mt-4 max-w-md font-display text-[28px] font-extrabold leading-[1.05] sm:text-4xl">
              Соберём план продвижения за один созвон
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-paper/60">
              Посмотрим ваш сайт, конкурентов и текущие заявки. Скажем честно, что даст результат, а что нет.
            </p>
            <Button to="/contacts" size="lg" arrow className="mt-7">
              Оставить заявку
            </Button>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/40">Услуги</p>
              <ul className="mt-4 space-y-2.5">
                {servicesNav.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`} className={linkClass}>
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/40">Агентство</p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-paper/40">Контакты</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href={site.phoneHref} className="text-sm font-semibold text-paper transition-colors hover:text-lilac">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.telegram.href} target="_blank" rel="noreferrer noopener" className={linkClass}>
                    {site.telegram.label}
                  </a>
                </li>
                <li>
                  <a href={site.viber.href} className={linkClass}>
                    {site.viber.label}
                  </a>
                </li>
                <li className="pt-1 text-[13px] leading-relaxed text-paper/50">
                  {site.region}
                  <br />
                  {site.responseTime}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-[13px] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. Работаем официально по договору.
          </p>
          <p>
            УНП {site.unp} · Вся Беларусь, онлайн
          </p>
        </div>
      </Container>

      <div className="overflow-hidden border-t border-paper/10" aria-hidden="true">
        <span className="block select-none whitespace-nowrap px-3 font-display text-[16vw] font-extrabold leading-[0.82] tracking-[-0.04em] outline-paper">
          M24MEDIA
        </span>
      </div>
    </footer>
  )
}
