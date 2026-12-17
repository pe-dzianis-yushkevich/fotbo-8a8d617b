import { useState } from 'react'
import { Link } from 'react-router-dom'
import Section from '../../components/ui/Section.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import SectionLabel from '../../components/ui/SectionLabel.jsx'
import ArrowLink from '../../components/ui/ArrowLink.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import Stat from '../../components/ui/Stat.jsx'
import Tag from '../../components/ui/Tag.jsx'
import Ticker from '../../components/ui/Ticker.jsx'
import Button from '../../components/ui/Button.jsx'
import LeadForm from '../../components/forms/LeadForm.jsx'
import { agencyStats, niches, servicesNav, site } from '../../data/site.js'
import { cn } from '../../lib/cn.js'

const formatNumber = (value) => new Intl.NumberFormat('ru-RU').format(Number(value) || 0)

const priceLabel = (service) =>
  service.group === 'target'
    ? `от ${formatNumber(service.priceFrom)} BYN / мес`
    : `от ${formatNumber(service.priceFrom)} BYN`

// ─── бегущая строка ниш ─────────────────────────────────────────────────────
export function NicheTicker() {
  const items = [
    ...niches,
    'Услуги',
    'Оптовые продажи',
    'Локальный бизнес',
    'Медицинские центры',
    'Строительство домов',
  ]

  return <Ticker items={items} />
}

// ─── 01 — услуги ────────────────────────────────────────────────────────────
function ServiceCard({ service, index }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex h-full flex-col justify-between border border-line bg-paper p-5 transition-colors duration-200 hover:border-ink sm:p-6"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-primary">
            {String(index).padStart(2, '0')}
          </span>
          <span className="text-right text-[10px] font-bold uppercase leading-tight tracking-[0.16em] text-graphite">
            {service.groupTitle}
          </span>
        </div>
        <h3 className="mt-4 font-display text-lg font-bold leading-[1.15] text-ink transition-colors duration-200 group-hover:text-primary">
          {service.title}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-graphite">{service.tagline}</p>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-graphite">
          {priceLabel(service)}
        </span>
        <span
          aria-hidden="true"
          className="text-sm text-ink transition-transform duration-200 group-hover:translate-x-1"
        >
          →
        </span>
      </div>
    </Link>
  )
}

function FeaturedServiceCard({ service, total }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex h-full flex-col bg-primary p-5 text-paper transition-colors duration-200 hover:bg-primary-deep sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-paper/70">
          01 / {String(total).padStart(2, '0')}
        </span>
        <span className="border border-paper/30 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-paper">
          {service.groupTitle}
        </span>
      </div>

      <h3 className="mt-4 font-display text-2xl font-bold leading-[1.08] sm:text-[30px]">{service.title}</h3>
      <p className="mt-3 max-w-[32rem] text-[15px] leading-relaxed text-paper/85">{service.tagline}</p>

      {service.imageUrl ? (
        <div className="mt-6 aspect-[16/9] overflow-hidden bg-primary-deep">
          <img
            src={service.imageUrl}
            alt={service.title}
            width={940}
            height={650}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-paper/25 pt-5 sm:mt-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-paper/60">Ведение</p>
          <p className="mt-1 font-display text-lg font-extrabold leading-none sm:text-xl">
            {priceLabel(service)}
          </p>
        </div>
        <span className="inline-flex items-center gap-2 text-sm font-bold">
          Подробнее
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  )
}

export function ServicesGrid({ services }) {
  const ordered = [...services].sort((a, b) => (a.order || 0) - (b.order || 0))
  const featured = ordered.find((service) => service.group === 'target') || ordered[0]
  const rest = ordered.filter((service) => service.slug !== featured?.slug)

  return (
    <Section tone="paper" spacing="normal" className="border-b border-line">
      <SectionHeading
        number="01"
        label="Услуги"
        title="Пять направлений, из которых собирается поток заявок"
        lead="Можно взять одно направление, можно связку: тогда реклама и посадочная страница подчинены одной цели — заявке, а не клику."
        action={<ArrowLink to="/services">Все услуги и цены</ArrowLink>}
      />

      {featured ? (
        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FeaturedServiceCard service={featured} total={ordered.length} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {rest.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index + 2} />
            ))}
          </div>
        </div>
      ) : (
        <div aria-busy="true" className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-12">
          <div className="h-72 animate-pulse bg-surface lg:col-span-6" />
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="h-36 animate-pulse bg-surface" />
            ))}
          </div>
          <p className="sr-only">Загружаем список услуг</p>
        </div>
      )}
    </Section>
  )
}

// ─── 02 — цифры ─────────────────────────────────────────────────────────────
export function StatsRow() {
  return (
    <Section tone="ink" spacing="compact" className="overflow-hidden">
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-10 select-none font-display text-[140px] font-extrabold leading-none text-paper/10 lg:-top-16 lg:text-[220px]"
        >
          24
        </span>

        <div className="relative">
          <div className="flex flex-col gap-3 border-b border-paper/20 pb-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
            <SectionLabel number="02" label="Агентство в цифрах" dark />
            <p className="max-w-md text-[14px] leading-relaxed text-paper/60">
              Не обещаем охваты. Считаем заявки, их цену и то, сколько из них стало клиентами.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-10">
            {agencyStats.map((item, index) => (
              <Reveal key={item.label} delay={index * 80}>
                <Stat value={item.value} label={item.label} dark />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

// ─── 03 — кейсы ─────────────────────────────────────────────────────────────
function MainCase({ item }) {
  return (
    <article className="flex h-full flex-col border border-line bg-paper">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <img
          src={item.coverImage}
          alt={item.title}
          width={940}
          height={650}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <span className="absolute left-0 top-0 bg-paper px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
          {item.niche}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold leading-[1.15] text-ink sm:text-2xl">{item.title}</h3>
        <p className="mt-2 text-[13px] text-graphite">
          {item.client} · {item.period}
        </p>
        <div className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-5">
          {item.results.map((result) => (
            <div key={result.metric}>
              <p className="font-display text-base font-extrabold leading-none text-primary sm:text-xl">
                {result.value}
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase leading-tight tracking-[0.1em] text-graphite">
                {result.metric}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

function SideCase({ item }) {
  return (
    <article className="flex h-full gap-4 border border-line bg-paper p-4 transition-colors duration-200 hover:border-ink">
      <div className="h-[86px] w-[86px] shrink-0 overflow-hidden bg-surface sm:h-[100px] sm:w-[100px]">
        <img
          src={item.coverImage}
          alt={item.title}
          width={940}
          height={650}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0">
        <Tag tone="lilac">{item.niche}</Tag>
        <h3 className="mt-2 font-display text-[15px] font-bold leading-[1.2] text-ink">{item.title}</h3>
        <p className="mt-2 text-[12px] leading-snug text-graphite">
          {item.results.slice(0, 2).map((result, index) => (
            <span key={result.metric} className={index > 0 ? 'ml-3 inline-block' : 'inline-block'}>
              <span className="font-bold text-primary-deep">{result.value}</span> {result.metric.toLowerCase()}
            </span>
          ))}
        </p>
      </div>
    </article>
  )
}

export function FeaturedCases({ cases }) {
  const shown = cases.slice(0, 3)
  if (!shown.length) return null
  const [main, ...side] = shown

  return (
    <Section tone="paper" spacing="normal" className="border-b border-line">
      <SectionHeading
        number="03"
        label="Кейсы"
        title="Разные ниши — одинаковый вопрос: сколько стоит заявка"
        lead="Шесть историй с цифрами до и после: магазин обуви, стоматология, студия красоты, кофейня, онлайн-школа и автосервис."
        action={<ArrowLink to="/cases">Все кейсы по нишам</ArrowLink>}
      />

      <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MainCase item={main} />
        </div>
        <div className="grid gap-4 lg:col-span-5">
          {side.map((item) => (
            <SideCase key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </Section>
  )
}

// ─── 04 — процесс ───────────────────────────────────────────────────────────
const processSteps = [
  {
    title: 'Бриф и созвон',
    text: '40 минут: продукт, география, средний чек и что вы уже пробовали. Без презентаций о нас.',
  },
  {
    title: 'План и смета',
    text: 'Присылаем гипотезы, структуру кампаний или сайта и бюджет на первые 1–3 месяца.',
  },
  {
    title: 'Договор',
    text: 'Фиксируем объём работ, сроки, доступы и порядок оплаты. Работаем официально, с закрывающими документами.',
  },
  {
    title: 'Запуск',
    text: 'Собираем кампании или сайт, запускаем тесты. Первые заявки обычно на 7–14 день.',
  },
  {
    title: 'Отчёт и рост',
    text: 'Каждую неделю — цифры и решения: что отключаем, что усиливаем, куда переносим бюджет.',
  },
]

export function ProcessSteps() {
  return (
    <Section tone="surface" spacing="normal">
      <SectionHeading
        number="04"
        label="Как работаем"
        title="Пять шагов от брифа до недельного отчёта"
        lead="Прозрачный процесс: вы всегда знаете, на каком этапе задача, кто за неё отвечает и что будет на выходе."
      />

      <ol className="mt-8 grid gap-7 lg:mt-10 lg:grid-cols-5 lg:gap-0">
        {processSteps.map((step, index) => (
          <li
            key={step.title}
            className={cn(
              'border-t border-ink/20 pt-5 lg:border-l lg:border-t-0 lg:border-line lg:pl-5 lg:pt-0',
              index === 0 && 'lg:border-l-0 lg:pl-0',
            )}
          >
            <span
              aria-hidden="true"
              className="block font-display text-[40px] font-extrabold leading-none text-ink/15 lg:text-[46px]"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 font-display text-base font-bold leading-tight text-ink">{step.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-graphite">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-col gap-4 border-t border-ink/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] text-ink">
          <span className="font-bold">Средний срок</span> от брифа до первых заявок — 7–14 дней.
        </p>
        <Button href="#lead" variant="outline" arrow>
          Оставить заявку
        </Button>
      </div>
    </Section>
  )
}

// ─── 05 — отзывы ────────────────────────────────────────────────────────────
export function ReviewsSlider({ reviews }) {
  const [index, setIndex] = useState(0)
  const total = reviews.length

  if (!total) return null
  const review = reviews[((index % total) + total) % total]
  const move = (delta) => setIndex((prev) => (prev + delta + total) % total)
  const serviceTitle = servicesNav.find((service) => service.slug === review.serviceSlug)?.title

  return (
    <Section tone="lilac" spacing="normal">
      <SectionHeading
        number="05"
        label="Отзывы"
        title="Что говорят те, кто платит по счёту и читает отчёты"
        lead="Пять клиентов из разных ниш — о цифрах, сроках и о том, как выглядит работа по договору."
        action={
          <div className="flex items-center gap-3">
            <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-ink">
              {String((index % total) + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Предыдущий отзыв"
                className="flex h-10 w-10 items-center justify-center border border-ink/25 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Следующий отзыв"
                className="flex h-10 w-10 items-center justify-center border border-ink/25 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
              >
                →
              </button>
            </div>
          </div>
        }
      />

      <div aria-live="polite" className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="border border-ink/15 bg-paper p-5 sm:p-6">
            <div className="flex items-center gap-1 text-sm text-primary">
              <span aria-hidden="true" className="tracking-[0.2em]">
                {'★'.repeat(review.rating || 5)}
              </span>
              <span className="sr-only">Оценка {review.rating || 5} из 5</span>
            </div>
            <p className="mt-4 font-display text-base font-bold text-ink">{review.author}</p>
            <p className="mt-1 text-[13px] leading-snug text-graphite">
              {review.role}, {review.company}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
              <Tag tone="lilac">{review.niche}</Tag>
              {serviceTitle ? <Tag tone="outline">{serviceTitle}</Tag> : null}
            </div>
          </div>
        </div>

        <blockquote className="lg:col-span-8 lg:border-l lg:border-ink/15 lg:pl-10">
          <p className="font-display text-lg font-bold leading-[1.35] text-ink sm:text-[22px] sm:leading-[1.3]">
            «{review.text}»
          </p>
          <footer className="mt-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-graphite">
            {review.company}
          </footer>
        </blockquote>
      </div>
    </Section>
  )
}

// ─── 06 — заявка ────────────────────────────────────────────────────────────
const leadBullets = [
  'Отвечаем в день обращения, работаем по всей Беларуси',
  'План с бюджетом, сроками и ожидаемой ценой заявки',
  'Консультация онлайн — бесплатно, без обязательств',
]

export function LeadCtaSection() {
  return (
    <Section id="lead" tone="paper" spacing="normal">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionLabel number="06" label="Заявка" />
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.05] text-ink sm:text-4xl">
            Оставьте имя и телефон — вернёмся с планом
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-graphite">
            Всего два поля — без длинных анкет и поездок в офис. Свяжемся онлайн, уточним задачу и скажем
            честно, что даст результат, за что платите и когда будут заявки.
          </p>

          <ul className="mt-6 space-y-3 border-t border-line pt-5">
            {leadBullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-[14px] leading-snug text-ink">
                <span aria-hidden="true" className="mt-1.5 block h-1.5 w-1.5 shrink-0 bg-primary" />
                {bullet}
              </li>
            ))}
          </ul>

          <div className="mt-7 border-t border-line pt-5">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-graphite">Прямая связь</p>
            <a
              href={site.phoneHref}
              className="mt-1 inline-block font-display text-xl font-extrabold text-ink transition-colors duration-200 hover:text-primary"
            >
              {site.phone}
            </a>
            <p className="mt-1 text-[13px] text-graphite">
              {site.region} · {site.email}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-[13px] font-semibold">
              <a
                href={site.telegram.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-graphite transition-colors hover:text-primary"
              >
                {site.telegram.label}
              </a>
              <a
                href={site.viber.href}
                className="text-graphite transition-colors hover:text-primary"
              >
                {site.viber.label}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <LeadForm
            title="Быстрая заявка"
            description="Оставьте имя и номер телефона — перезвоним или напишем в Telegram / Viber и обсудим ваш проект."
            source="Главная — блок заявки"
          />
        </div>
      </div>
    </Section>
  )
}
