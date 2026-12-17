import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { list } from '../../services/api.js'
import { site } from '../../data/site.js'
import ArrowLink from '../../components/ui/ArrowLink.jsx'
import Button from '../../components/ui/Button.jsx'
import LeadForm from '../../components/forms/LeadForm.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import Section from '../../components/ui/Section.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import SectionLabel from '../../components/ui/SectionLabel.jsx'
import Tag from '../../components/ui/Tag.jsx'
import { cn } from '../../lib/cn.js'

/* ------------------------------------------------------------------ data */

// Group order and the editorial note printed next to each group heading.
const GROUP_ORDER = ['target', 'context', 'web']

const GROUP_NOTES = {
  target:
    'Instagram и TikTok: аудитории, креативы и ежедневный контроль цены заявки. Для услуг, красоты, товаров и обучения.',
  context:
    'Google Ads и Яндекс Директ: горячий спрос из поиска, где человек уже ищет решение и готов оставить номер.',
  web: 'Сайт под ключ: структура, дизайн, вёрстка, аналитика. Чтобы рекламный трафик не уходил в пустую страницу.',
}

/** Numbers in BYN are grouped the Belarusian way: 1 800 BYN. */
export function formatByn(value) {
  return new Intl.NumberFormat('ru-RU').format(Number(value) || 0)
}

export function priceFromLabel(value) {
  return `от ${formatByn(value)} BYN`
}

/** Services come from the API, sorted by their editorial order. */
export function useServices() {
  const [services, setServices] = useState([])
  const [state, setState] = useState('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    setState('loading')
    list('services')
      .then((rows) => {
        if (!alive) return
        const sorted = [...(Array.isArray(rows) ? rows : [])].sort(
          (a, b) => (a.order ?? 99) - (b.order ?? 99),
        )
        setServices(sorted)
        setState('ready')
      })
      .catch(() => {
        if (alive) setState('error')
      })
    return () => {
      alive = false
    }
  }, [attempt])

  return { services, state, retry: () => setAttempt((value) => value + 1) }
}

export function groupServices(services) {
  const groups = []
  GROUP_ORDER.forEach((key) => {
    const items = services.filter((service) => service.group === key)
    if (items.length) {
      groups.push({ key, title: items[0].groupTitle || key, note: GROUP_NOTES[key] || '', items })
    }
  })
  const rest = services.filter((service) => !GROUP_ORDER.includes(service.group))
  if (rest.length) groups.push({ key: 'other', title: 'Другие услуги', note: '', items: rest })
  return groups
}

/* --------------------------------------------------------------- states */

export function ServicePageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1240px] animate-pulse px-5 py-16 sm:px-8" aria-busy="true">
      <div className="h-3 w-28 bg-surface" />
      <div className="mt-6 h-10 w-3/4 bg-surface" />
      <div className="mt-3 h-10 w-1/2 bg-surface" />
      <div className="mt-10 space-y-3">
        {[0, 1, 2, 3, 4].map((index) => (
          <div key={index} className="h-16 w-full bg-surface" />
        ))}
      </div>
      <span className="sr-only">Загружаем услуги</span>
    </div>
  )
}

export function ServiceLoadError({ onRetry }) {
  return (
    <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8">
      <div className="border-t-2 border-ink pt-6">
        <SectionLabel number="00" label="Ошибка" />
        <h1 className="mt-4 font-display text-3xl font-bold text-ink sm:text-4xl">
          Не удалось загрузить услуги
        </h1>
        <p className="mt-3 max-w-xl text-graphite">
          Похоже, пропала связь с сервером. Попробуйте ещё раз — или напишите нам, и мы пришлём
          описание услуг письмом.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {onRetry ? (
            <Button onClick={onRetry} arrow>
              Попробовать снова
            </Button>
          ) : null}
          <Button href={site.phoneHref} variant="outline">
            {site.phone}
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ServiceNotFound() {
  return (
    <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8">
      <div className="border-t-2 border-ink pt-6">
        <SectionLabel number="404" label="Страница не найдена" />
        <h1 className="mt-4 font-display text-3xl font-bold text-ink sm:text-5xl">
          Такой услуги у нас нет
        </h1>
        <p className="mt-4 max-w-xl text-graphite">
          Возможно, ссылка устарела. Посмотрите все пять услуг — таргет, контекст и разработку
          сайтов — или напишите нам, и мы подберём формат под задачу.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button to="/services" arrow>
            Все услуги
          </Button>
          <Button to="/contacts" variant="outline">
            Написать нам
          </Button>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- hub list */

function ServiceRow({ service, index }) {
  const platforms = service.platforms || []
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group grid grid-cols-12 items-baseline gap-x-3 gap-y-2 border-b border-line py-6 transition-colors hover:bg-lilac/60 sm:gap-x-5 sm:py-7"
    >
      <span className="col-span-2 font-display text-xs font-extrabold tracking-[0.14em] text-primary sm:col-span-1">
        {String(index).padStart(2, '0')}
      </span>
      <div className="col-span-10 sm:col-span-5">
        <h3 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-primary-deep sm:text-xl">
          {service.title}
        </h3>
        <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-graphite">{service.tagline}</p>
      </div>
      <div className="col-span-10 col-start-3 flex flex-wrap gap-1.5 sm:col-span-3 sm:col-start-auto">
        {platforms.slice(0, 3).map((platform) => (
          <Tag key={platform} tone="outline">
            {platform}
          </Tag>
        ))}
      </div>
      <div className="col-span-6 col-start-3 sm:col-span-2 sm:col-start-auto sm:text-right">
        <div className="font-display text-[15px] font-bold text-ink">{priceFromLabel(service.priceFrom)}</div>
        <div className="mt-1 text-[13px] leading-snug text-graphite">{service.duration}</div>
      </div>
      <div className="col-span-3 text-right sm:col-span-1">
        <span
          aria-hidden="true"
          className="inline-block text-lg text-primary transition-transform duration-200 group-hover:translate-x-1"
        >
          →
        </span>
      </div>
    </Link>
  )
}

export function ServiceGroups({ services }) {
  const groups = groupServices(services)
  let counter = 0

  return (
    <div className="space-y-14 lg:space-y-20">
      {groups.map((group, groupIndex) => (
        <Reveal key={group.key} delay={groupIndex * 60}>
          <div className="border-t-2 border-ink pt-5">
            <div className="grid gap-4 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <SectionLabel
                  number={String(groupIndex + 1).padStart(2, '0')}
                  label="Направление"
                />
                <h2 className="mt-4 font-display text-[24px] font-bold leading-[1.08] text-ink sm:text-3xl lg:text-[34px]">
                  {group.title}
                </h2>
              </div>
              {group.note ? (
                <p className="text-[15px] leading-relaxed text-graphite lg:col-span-5 lg:pt-1">
                  {group.note}
                </p>
              ) : null}
            </div>
            <ul className="mt-7 border-t border-line">
              {group.items.map((service) => {
                counter += 1
                return (
                  <li key={service.slug}>
                    <ServiceRow service={service} index={counter} />
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/* ----------------------------------------------------------- price table */

export function ServicePriceTable({ services }) {
  return (
    <div className="mt-8 overflow-x-auto">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <caption className="sr-only">
          Стоимость услуг агентства: работа без учёта рекламного бюджета
        </caption>
        <thead>
          <tr className="border-y-2 border-ink">
            <th scope="col" className="py-3 pr-6 text-[11px] font-bold uppercase tracking-[0.16em] text-graphite">
              Услуга
            </th>
            <th scope="col" className="py-3 pr-6 text-[11px] font-bold uppercase tracking-[0.16em] text-graphite">
              Площадки
            </th>
            <th scope="col" className="py-3 pr-6 text-[11px] font-bold uppercase tracking-[0.16em] text-graphite">
              Старт
            </th>
            <th
              scope="col"
              className="py-3 text-right text-[11px] font-bold uppercase tracking-[0.16em] text-graphite"
            >
              Стоимость
            </th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service.slug} className="border-b border-line transition-colors hover:bg-paper">
              <th scope="row" className="py-4 pr-6 text-left align-top font-semibold text-ink">
                <Link to={`/services/${service.slug}`} className="hover:text-primary-deep">
                  {service.title}
                </Link>
              </th>
              <td className="py-4 pr-6 align-top text-[14px] leading-relaxed text-graphite">
                {(service.platforms || []).join(' · ')}
              </td>
              <td className="py-4 pr-6 align-top text-[14px] leading-relaxed text-graphite">
                {service.duration}
              </td>
              <td className="whitespace-nowrap py-4 text-right align-top font-display text-[15px] font-bold text-ink">
                {priceFromLabel(service.priceFrom)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ----------------------------------------------------------- pricing note */

const PRICING_ITEMS = [
  {
    number: '01',
    title: 'Рекламный бюджет',
    text: 'Уходит напрямую в кабинет Instagram, TikTok, Google Ads или Яндекс Директа — вы пополняете его сами и видите каждое списание. Мы не берём процент с рекламных денег.',
  },
  {
    number: '02',
    title: 'Работа агентства',
    text: 'Фиксированная сумма в договоре: настройка, ведение, креативы и отчёты. В течение оплаченного месяца она не меняется — даже если работы окажется больше.',
  },
  {
    number: '03',
    title: 'Сайт под ключ',
    text: 'Смета по этапам: прототип, дизайн, вёрстка, запуск и аналитика. Платите по этапам, правки в рамках согласованного объёма — без доплат.',
  },
]

export function PricingNote() {
  return (
    <div>
      <div className="grid gap-8 md:grid-cols-3 md:gap-0">
        {PRICING_ITEMS.map((item, index) => (
          <Reveal
            key={item.number}
            delay={index * 80}
            className={cn(
              'md:px-7',
              index === 0 && 'md:pl-0',
              index > 0 && 'md:border-l md:border-line',
            )}
          >
            <div className="border-t border-line pt-4 md:border-t-0 md:pt-0">
              <span className="font-display text-xs font-extrabold tracking-[0.14em] text-primary">
                {item.number}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">{item.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-graphite">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-9 max-w-3xl border-t border-line pt-5 text-[15px] leading-relaxed text-graphite">
        Работаем официально: договор, счёт, акт и закрывающие документы. С юрлицами и ИП —
        безналичный расчёт, с самозанятыми и физлицами — тоже по договору. Рекламные кабинеты
        остаются вашими: доступы мы получаем, но владельцем остаётесь вы.
      </p>
    </div>
  )
}

/* ----------------------------------------------------------- detail hero */

export function ServiceHero({ service, index, total }) {
  const platforms = service.platforms || []
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <div aria-hidden="true" className="hairline-grid pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 lg:block" />
      <div className="mx-auto w-full max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12 lg:py-16">
        <nav aria-label="Хлебные крошки" className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-graphite">
          <Link to="/services" className="transition-colors hover:text-primary">
            Услуги
          </Link>
          <span aria-hidden="true" className="text-line">/</span>
          <span className="text-ink">{service.groupTitle}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionLabel number="01" label={service.groupTitle} />
            <h1 className="mt-4 font-display text-[30px] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[54px]">
              {service.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-graphite sm:text-xl">
              {service.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="#lead" size="lg" arrow>
                Обсудить услугу
              </Button>
              <Button to="/cases" variant="outline" size="lg">
                Смотреть кейсы
              </Button>
            </div>

            <dl className="mt-10 grid gap-x-8 gap-y-5 border-t-2 border-ink pt-5 sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-graphite">
                  Стоимость
                </dt>
                <dd className="mt-1.5 font-display text-xl font-bold text-ink">
                  {priceFromLabel(service.priceFrom)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-graphite">
                  Сроки
                </dt>
                <dd className="mt-1.5 text-[15px] font-semibold leading-snug text-ink">
                  {service.duration}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-graphite">
                  Площадки
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {platforms.map((platform) => (
                    <Tag key={platform} tone="outline">
                      {platform}
                    </Tag>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div aria-hidden="true" className="absolute -right-3 -top-3 hidden h-full w-full bg-primary sm:block" />
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                <img
                  src={service.imageUrl}
                  alt={`${service.title} — иллюстрация услуги`}
                  width={940}
                  height={650}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="relative mt-4 flex items-center justify-between border border-ink bg-paper px-4 py-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-graphite">
                Услуга агентства
              </span>
              <span className="font-display text-sm font-extrabold text-ink">
                {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- overview */

const KEEPS_ITEMS = [
  'Доступы к рекламным кабинетам и аналитике — владелец вы, не агентство',
  'Исходники креативов: видео, баннеры, тексты объявлений',
  'Отчёты за весь период работы — в таблице, которую можно открыть без нас',
  'Договор, счёт и акт по каждому месяцу',
]

export function ServiceOverview({ service }) {
  const paragraphs = (service.description || '').split('\n').filter(Boolean)
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <div className="space-y-5 text-[17px] leading-relaxed text-graphite">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className={index === 0 ? 'text-lg text-ink sm:text-xl' : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
      <div className="lg:col-span-5">
        <div className="bg-lilac p-6 sm:p-7">
          <h3 className="font-display text-lg font-bold text-ink">Что остаётся у вас</h3>
          <ul className="mt-5 space-y-3 border-t border-primary/20 pt-5">
            {KEEPS_ITEMS.map((item, index) => (
              <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink/80">
                <span className="mt-1 block h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------- deliverables */

export function WhatYouGet({ service }) {
  const items = service.deliverables || []
  return (
    <div className="grid gap-x-10 gap-y-0 border-t border-line sm:grid-cols-2">
      {items.map((item, index) => (
        <Reveal
          key={item}
          delay={(index % 2) * 60}
          className="flex gap-4 border-b border-line py-4"
        >
          <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-primary">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p className="text-[15px] leading-relaxed text-ink">{item}</p>
        </Reveal>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------- process */

export function ServiceProcess({ service }) {
  const steps = service.process || []
  return (
    <ol className="grid gap-x-6 gap-y-8 border-t-2 border-ink pt-6 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, index) => (
        <Reveal as="li" key={step.step || index} delay={index * 70} className="group">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold leading-none text-primary">
              {String(step.step || index + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-line transition-colors group-hover:bg-primary" />
          </div>
          <h3 className="mt-4 font-display text-[17px] font-bold leading-snug text-ink">{step.title}</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-graphite">{step.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}

/* ----------------------------------------------------- platforms & needs */

const START_ITEMS = [
  {
    title: 'Доступы',
    text: 'Кабинет, домен, админка сайта или CRM. Если чего-то нет — создадим на ваше юрлицо и передадим вам.',
  },
  {
    title: 'Материалы',
    text: 'Фото, видео, прайс, тексты. Если материалов нет — снимем и напишем сами, это входит в работу.',
  },
  {
    title: 'Посадочная страница',
    text: 'Проверим, куда ведёт реклама: если страница теряет заявки, соберём новую или переделаем существующую.',
  },
  {
    title: 'Бюджет и цель',
    text: 'Сумма на работу и на тесты, а также что считаем результатом: заявку, звонок, запись или продажу.',
  },
]

export function ServicePlatforms({ service }) {
  const platforms = service.platforms || []
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div className="flex flex-wrap gap-2">
          {platforms.map((platform) => (
            <Tag key={platform} tone="paper" className="px-4 py-1.5">
              {platform}
            </Tag>
          ))}
        </div>
        <p className="mt-6 text-[15px] leading-relaxed text-paper/70">
          Кабинеты оформляем на ваше юрлицо или ИП: если однажды решите сменить подрядчика, вся
          история кампаний, аудиторий и статистики останется у вас.
        </p>
      </div>
      <div className="lg:col-span-7">
        <h3 className="font-display text-lg font-bold text-paper">Что нужно от вас для старта</h3>
        <ul className="mt-5 grid gap-x-8 gap-y-5 border-t border-paper/20 pt-5 sm:grid-cols-2">
          {START_ITEMS.map((item, index) => (
            <li key={item.title}>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-lilac">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4 className="font-display text-[15px] font-bold text-paper">{item.title}</h4>
              </div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-paper/60">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- case proof */

export function RelatedCases({ cases }) {
  if (!cases || !cases.length) return null
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cases.map((item, index) => (
          <Reveal key={item.id || item.slug} delay={index * 70} className="h-full">
            <article className="flex h-full flex-col border border-line bg-paper transition-colors hover:border-ink">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <img
                  src={item.coverImage}
                  alt={`${item.niche}: ${item.client}`}
                  width={940}
                  height={650}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3">
                  <Tag tone="violet">{item.niche}</Tag>
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-graphite">
                  {item.client}
                </p>
                <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                <dl className="mt-auto space-y-1.5 border-t border-line pt-4">
                  {(item.results || []).slice(0, 2).map((result) => (
                    <div key={result.metric} className="flex items-baseline justify-between gap-3">
                      <dt className="text-[13px] text-graphite">{result.metric}</dt>
                      <dd className="font-display text-[15px] font-extrabold text-primary">
                        {result.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[12px] text-graphite">{item.period}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="mt-5 text-[12px] leading-relaxed text-graphite">
        * Кейсы показывают структуру нашей работы и отчётов. Демонстрационные примеры заменяются
        реальными проектами клиентов.
      </p>
    </div>
  )
}

/* ---------------------------------------------------------------- review */

export function ServiceReview({ reviews }) {
  if (!reviews || !reviews.length) return null
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      {reviews.slice(0, 2).map((review, index) => (
        <Reveal
          key={review.id || review.author}
          delay={index * 80}
          className={reviews.length > 1 ? 'lg:col-span-6' : 'lg:col-span-8'}
        >
          <figure className="flex h-full flex-col">
            <div className="flex items-baseline justify-between border-t border-primary/25 pt-4">
              <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-primary-deep">
                Отзыв клиента
              </span>
              <span className="text-[12px] font-semibold text-graphite">{review.niche}</span>
            </div>
            <blockquote className="mt-4 text-[17px] leading-relaxed text-ink sm:text-lg">
              «{review.text}»
            </blockquote>
            <figcaption className="mt-5 text-[14px] text-graphite">
              <span className="font-semibold text-ink">{review.author}</span>, {review.role} —{' '}
              {review.company}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------ lead block */

const AFTER_LEAD = [
  'Свяжемся с вами онлайн в день обращения и зададим пять вопросов о продукте, географии и бюджете.',
  'В течение двух рабочих дней пришлём план: какие кампании запускаем, что входит и сколько стоит.',
  'Если план подходит — подписываем договор онлайн и стартуем. Без договора деньги не берём.',
]

export function ServiceLeadSection({
  number = '06',
  label = 'Заявка',
  title = 'Оставьте имя и телефон',
  description = 'Свяжемся онлайн, зададим несколько вопросов и в течение двух дней пришлём план: кампании, смету и сроки.',
  serviceSlug = '',
  source = 'Страница услуг',
  alternatives = [],
  className,
}) {
  return (
    <Section id="lead" tone="surface" className={className}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading number={number} label={label} title={title} lead={description} />
          <ol className="mt-8 border-t border-line">
            {AFTER_LEAD.map((step, index) => (
              <li key={step} className="flex gap-4 border-b border-line py-4">
                <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-[15px] leading-relaxed text-graphite">{step}</p>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
            <a href={site.phoneHref} className="font-display font-bold text-ink hover:text-primary-deep">
              {site.phone}
            </a>
            <a href={site.telegram.href} className="font-semibold text-graphite hover:text-primary" target="_blank" rel="noreferrer noopener">
              {site.telegram.label}
            </a>
            <a href={site.viber.href} className="font-semibold text-graphite hover:text-primary">
              {site.viber.label}
            </a>
          </div>

          {alternatives.length ? (
            <div className="mt-8 border-t border-line pt-5">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-graphite">
                Другие услуги
              </h3>
              <ul className="mt-3 space-y-2.5">
                {alternatives.map((item) => (
                  <li key={item.to}>
                    <ArrowLink to={item.to}>{item.label}</ArrowLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-7">
          <LeadForm serviceSlug={serviceSlug} source={source} />
        </div>
      </div>
    </Section>
  )
}
