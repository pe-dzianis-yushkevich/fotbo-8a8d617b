import { useEffect, useState } from 'react'
import { agencyStats, niches, site } from '../../data/site.js'
import { list } from '../../services/api.js'
import ArrowLink from '../../components/ui/ArrowLink.jsx'
import Button from '../../components/ui/Button.jsx'
import LeadForm from '../../components/forms/LeadForm.jsx'
import PageIntro from '../../components/ui/PageIntro.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import Section from '../../components/ui/Section.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import SectionLabel from '../../components/ui/SectionLabel.jsx'
import Stat from '../../components/ui/Stat.jsx'
import Tag from '../../components/ui/Tag.jsx'
import Ticker from '../../components/ui/Ticker.jsx'

// /about — manifesto, team roles, the contract workflow, geography, reviews
// (read from the API) and the lead form.

const teamPhoto = {
  url: 'https://images.pexels.com/photos/6224/hands-people-woman-working.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  width: 940,
  height: 650,
  avgColor: '#9F9E9B',
  alt: 'Команда M24Media разбирает макеты и рекламные кампании за большим столом',
}

const principles = [
  {
    title: 'Сначала цифры, потом креатив',
    text: 'До запуска считаем воронку: сколько показов нужно, чтобы получить заявку, и сколько может стоить заявка при вашем среднем чеке. Если экономика не сходится, говорим об этом до договора, а не в конце месяца.',
  },
  {
    title: 'Один ответственный за проект',
    text: 'Клиента ведёт один менеджер: он же ставит задачи байерам, дизайнеру и разработчику. Не нужно пересказывать историю заново каждому новому сотруднику и ждать ответа через три отдела.',
  },
  {
    title: 'Отчёт без маркетингового перевода',
    text: 'Раз в неделю — таблица: сколько потратили, сколько пришло заявок, цена заявки, что меняем на следующей неделе. Без «охватов» и «вовлечённости» в качестве главного аргумента.',
  },
]

const teamRoles = [
  {
    role: 'Стратег',
    text: 'Собирает бриф, считает экономику канала и пишет план на первый месяц: гипотезы, аудитории, бюджет, ожидаемая цена заявки.',
  },
  {
    role: 'Медиабайер по таргету',
    text: 'Instagram и TikTok: структура кампаний, аудитории, тесты креативов, ежедневный контроль ставок и частоты показов.',
  },
  {
    role: 'Специалист по контексту',
    text: 'Google Ads и Яндекс Директ: семантика, минус-слова, объявления, корректировки ставок и чистка нецелевых запросов.',
  },
  {
    role: 'Дизайнер и креативщик',
    text: 'Баннеры, сторис, ролики, тексты объявлений. Снимаем и монтируем сами — клиенту не нужно искать подрядчиков на каждый макет.',
  },
  {
    role: 'Разработчик',
    text: 'Сайты под ключ: структура, вёрстка, формы заявок, подключение аналитики и целей, чтобы реклама вела на страницу, которая конвертирует.',
  },
  {
    role: 'Аналитик',
    text: 'Метрика, цели, сводный отчёт по каналам. Проверяет, что заявки в кабинете и в CRM — это одни и те же заявки.',
  },
]

const workflow = [
  {
    title: 'Бриф и аудит',
    text: '40 минут созвона, доступы к кабинетам и сайту. Смотрим, что уже запускалось, и считаем ориентир по цене заявки.',
  },
  {
    title: 'Смета и договор',
    text: 'Присылаем смету с объёмом работ, сроком и KPI. Договор подписываем с юрлицом или ИП, выставляем счёт.',
  },
  {
    title: 'Доступы и аналитика',
    text: 'После оплаты — сбор семантики, установка целей, проверка форм. Ничего не запускаем, пока не видим заявки в цифрах.',
  },
  {
    title: 'Запуск кампаний',
    text: 'Первые кампании — через 3–5 рабочих дней после получения доступов. Первую неделю ведём в режиме теста.',
  },
  {
    title: 'Недельные отчёты',
    text: 'Каждый понедельник — отчёт и короткий разбор: что работает, что отключаем, что тестируем дальше, куда идёт бюджет.',
  },
  {
    title: 'Закрывающие документы',
    text: 'Акт и счёт в конце месяца, все доступы и рекламные материалы остаются у вас. Аккаунты мы не «привязываем» к агентству.',
  },
]

const contractPoints = [
  'объём работ и что в него не входит',
  'сроки запуска и отчётности',
  'ориентир по цене заявки',
  'порядок оплаты и закрывающие документы',
  'кому принадлежат рекламные кабинеты и сайт',
]

const geography = [
  { city: 'Минск', note: 'онлайн-созвоны и отчёты' },
  { city: 'Гомель', note: 'полностью онлайн' },
  { city: 'Брест', note: 'полностью онлайн' },
  { city: 'Гродно', note: 'полностью онлайн' },
  { city: 'Витебск', note: 'полностью онлайн' },
  { city: 'Могилёв', note: 'полностью онлайн' },
  { city: 'Бобруйск и малые города', note: 'полностью онлайн' },
]

function Stars({ rating = 5 }) {
  return (
    <span className="text-[13px] tracking-[0.2em] text-primary" aria-label={`Оценка: ${rating} из 5`}>
      {'★'.repeat(Math.max(1, Math.min(5, Number(rating) || 5)))}
    </span>
  )
}

function ReviewsBlock() {
  const [reviews, setReviews] = useState([])
  const [state, setState] = useState('loading')
  const [index, setIndex] = useState(0)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    setState('loading')
    list('reviews')
      .then((rows) => {
        if (!alive) return
        setReviews(Array.isArray(rows) ? rows : [])
        setIndex(0)
        setState('ready')
      })
      .catch(() => {
        if (alive) setState('error')
      })
    return () => {
      alive = false
    }
  }, [attempt])

  const total = reviews.length
  const review = total ? reviews[((index % total) + total) % total] : null
  const move = (delta) => setIndex((prev) => (prev + delta + total) % total)

  return (
    <Section tone="lilac">
      <SectionHeading
        number="05"
        label="Отзывы"
        title="Что говорят клиенты, которые читают наши отчёты"
        lead="Пять отзывов из разных ниш — о цифрах, сроках и о том, как выглядит работа по договору."
        action={
          total > 1 ? (
            <div className="flex items-center gap-3">
              <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-ink">
                {String((index % total) + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Предыдущий отзыв"
                  className="flex h-10 w-10 items-center justify-center border border-ink/25 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Следующий отзыв"
                  className="flex h-10 w-10 items-center justify-center border border-ink/25 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  →
                </button>
              </div>
            </div>
          ) : null
        }
      />

      {state === 'loading' ? (
        <div className="mt-10 grid animate-pulse gap-6 lg:grid-cols-12">
          <div className="h-56 bg-paper/70 lg:col-span-8" />
          <div className="h-56 bg-paper/70 lg:col-span-4" />
        </div>
      ) : state === 'error' ? (
        <div className="mt-10 flex flex-col items-start gap-4 border border-dashed border-ink/25 bg-paper p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-ink">Отзывы не загрузились. Попробуйте ещё раз — они лежат на нашем сервере.</p>
          <Button variant="outline" onClick={() => setAttempt((value) => value + 1)}>
            Попробовать снова
          </Button>
        </div>
      ) : review ? (
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <figure className="flex h-full flex-col justify-between border border-ink bg-paper p-7 sm:p-10">
              <div>
                <Stars rating={review.rating} />
                <blockquote className="mt-5 font-display text-[19px] font-bold leading-[1.45] text-ink sm:text-[22px]">
                  «{review.text}»
                </blockquote>
              </div>
              <figcaption className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
                <div>
                  <p className="font-display text-base font-bold text-ink">{review.author}</p>
                  <p className="mt-1 text-[13px] text-graphite">
                    {review.role ? `${review.role}, ` : ''}
                    {review.company}
                  </p>
                </div>
                {review.niche ? <Tag>{review.niche}</Tag> : null}
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-4">
            <div className="border border-ink/15 bg-paper/60 p-6">
              <SectionLabel number="05.1" label="Все отзывы" />
              <ul className="mt-4 border-t border-line">
                {reviews.map((item, position) => {
                  const active = position === (index % total + total) % total
                  return (
                    <li key={item.id} className="border-b border-line">
                      <button
                        type="button"
                        onClick={() => setIndex(position)}
                        aria-current={active ? 'true' : undefined}
                        className={`flex w-full items-baseline justify-between gap-3 py-3 text-left text-[14px] transition-colors ${
                          active ? 'text-primary-deep' : 'text-ink hover:text-primary'
                        }`}
                      >
                        <span className="font-semibold">{item.author}</span>
                        <span aria-hidden="true" className="text-[11px] uppercase tracking-[0.14em] text-graphite">
                          {active ? 'сейчас' : String(position + 1).padStart(2, '0')}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-4 text-[12px] leading-relaxed text-graphite">
                Отзывы опубликованы с согласия клиентов. Имена и названия компаний — демонстрационные.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </Section>
  )
}

export default function AboutPage() {
  return (
    <>
      <PageIntro
        number="04"
        label="О нас"
        title="Команда, которая отвечает за цифры в отчёте"
        lead="M24Media — онлайн-агентство в Беларуси. Настраиваем таргет и контекст, собираем сайты под ключ и каждую неделю показываем, сколько стоит заявка. Работаем по договору с юрлицами и ИП по всей стране."
        meta={[
          { label: 'Формат', value: 'Онлайн, без офиса' },
          { label: 'География', value: 'вся Беларусь' },
          { label: 'Договор', value: 'юрлица и ИП' },
          { label: 'В команде', value: '7 человек' },
        ]}
        action={
          <Button href="#lead" arrow>
            Оставить заявку
          </Button>
        }
        numeral="04"
      />

      <Ticker items={[...niches, 'Работаем по всей Беларуси', 'Договор и закрывающие документы']} />

      {/* 01 — манифест агентства */}
      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div aria-hidden="true" className="absolute -left-3 -top-3 hidden h-full w-full border-2 border-primary sm:block" />
              <figure className="relative">
                <div className="aspect-[4/3] overflow-hidden border border-ink/15 bg-surface">
                  <img
                    src={teamPhoto.url}
                    alt={teamPhoto.alt}
                    width={teamPhoto.width}
                    height={teamPhoto.height}
                    loading="lazy"
                    style={{ backgroundColor: teamPhoto.avgColor }}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 flex items-start justify-between gap-4 border-t border-line pt-3 text-[12px] leading-relaxed text-graphite">
                  <span>Разбор кампаний и макетов: так выглядит обычный вторник</span>
                  <span className="whitespace-nowrap font-bold uppercase tracking-[0.14em] text-ink">Онлайн</span>
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeading
              number="01"
              label="О агентстве"
              title="Мы продаём не «креатив», а заявки по понятной цене"
              lead="Агентство выросло из частной практики: два специалиста, которые вели таргет для знакомых магазинов и клиник. Сейчас это семь человек, но принцип тот же — на созвоне с вами говорят те, кто реально ведёт кампании."
            />
            <div className="mt-7 space-y-4 text-[17px] leading-relaxed text-graphite">
              <p>
                Мы берём проекты, где можем объяснить, откуда возьмутся заявки: e-commerce, медицина, красота,
                HoReCa, образование, авто, строительство. Если видим, что реклама не окупится на текущем сайте или
                среднем чеке, говорим прямо и предлагаем сначала починить сайт, а потом заливать бюджет.
              </p>
              <p>
                У нас нет отдела продаж: брифует тот, кто потом ведёт проект. Поэтому первый созвон — это не
                презентация, а разбор ваших цифр: что уже пробовали, какая была цена заявки, что мешает расти.
              </p>
            </div>

            <div className="mt-8 border-t border-line">
              {principles.map((item, index) => (
                <div key={item.title} className="flex gap-5 border-b border-line py-5">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-graphite">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 02 — команда и подход */}
      <Section tone="surface">
        <SectionHeading
          number="02"
          label="Команда"
          title="Кто ведёт ваш проект"
          lead="Семь человек, каждый отвечает за свой участок. Ниже — роли, а не должности: так понятно, кто именно будет делать работу и к кому идти с вопросом."
          action={<ArrowLink to="/services">Посмотреть услуги</ArrowLink>}
        />

        <div className="mt-10 grid gap-x-10 gap-y-0 md:grid-cols-2 lg:mt-14">
          {teamRoles.map((item, index) => (
            <Reveal key={item.role} delay={(index % 2) * 70} className="h-full">
              <article className="flex h-full gap-5 border-t border-line py-6">
                <span className="w-9 shrink-0 font-display text-2xl font-extrabold leading-none text-ink/15">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">{item.role}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-graphite">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-6 border-t-2 border-ink pt-6 lg:grid-cols-12">
          <p className="font-display text-lg font-bold leading-snug text-ink lg:col-span-5">
            Проект всегда ведёт один менеджер — тот, кто был на первом созвоне.
          </p>
          <p className="text-[15px] leading-relaxed text-graphite lg:col-span-7">
            Медиабайеры и разработчик подключаются по задаче, но отвечать за результат и отчётность будет одно
            человек. Если что-то идёт не по плану, вы узнаёте об этом от него, а не из счёта в конце месяца.
          </p>
        </div>
      </Section>

      {/* 03 — работа по договору */}
      <Section tone="paper">
        <SectionHeading
          number="03"
          label="По договору"
          title="Как выглядит работа с юридическим лицом или ИП"
          lead="Шесть шагов от первого созвона до закрывающих документов. На каждом этапе понятно, что делаем мы, а что нужно от вас — и сколько это занимает времени."
        />

        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {workflow.map((step, index) => (
            <Reveal key={step.title} delay={(index % 3) * 70} as="li">
              <div className="border-t-2 border-ink pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-primary">
                    Шаг {String(index + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="font-display text-3xl font-extrabold leading-none text-ink/10">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-12 grid gap-8 border border-ink/15 bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionLabel number="03.1" label="В договоре" />
            <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-ink">
              Что фиксируем на бумаге до старта
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-graphite">
              Образец договора и смету пришлём до подписания — можно показать юристу и сравнить с другими
              предложениями. Работаем с юрлицами и ИП, оплата по счёту, закрывающие документы каждый месяц.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <ArrowLink href={site.telegram.href}>Попросить образец договора</ArrowLink>
              <ArrowLink href={site.phoneHref}>Позвонить: {site.phone}</ArrowLink>
            </div>
          </div>
          <ul className="grid gap-x-8 lg:col-span-7 sm:grid-cols-2">
            {contractPoints.map((point, index) => (
              <li key={point} className="flex gap-3 border-b border-line py-3 text-[15px] text-ink">
                <span aria-hidden="true" className="font-display text-[11px] font-extrabold text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 04 — география и цифры */}
      <Section tone="ink">
        <SectionHeading
          number="04"
          dark
          label="Онлайн и география"
          title="Работаем онлайн по всей Беларуси"
          lead="У нас нет физического офиса — все процессы выстроены удалённо. Созвоны, еженедельные отчёты и согласования проходят онлайн, поэтому география не ограничивает: важен продукт и сайт."
        />

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <ul className="border-t border-paper/20">
              {geography.map((item) => (
                <li
                  key={item.city}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-paper/20 py-3.5"
                >
                  <span className="font-display text-base font-bold text-paper">{item.city}</span>
                  <span className="text-[13px] text-paper/55">{item.note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[14px] leading-relaxed text-paper/60">
              Все встречи проводим онлайн — по видеосвязи или в мессенджере. Договоры с юрлицами и ИП подписываем
              через ЭДО или отправляем почтой, без лишних поездок.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-x-8 gap-y-9 border-t border-paper/20 pt-8 sm:gap-y-10">
              {agencyStats.map((stat) => (
                <Stat key={stat.label} value={stat.value} label={stat.label} dark />
              ))}
            </div>
            <div className="mt-9 border border-paper/20 p-5">
              <SectionLabel number="04.1" label="Реквизиты" dark />
              <dl className="mt-4 space-y-2 text-[14px]">
                <div className="flex justify-between gap-4 border-b border-paper/15 pb-2">
                  <dt className="text-paper/55">Юрлицо</dt>
                  <dd className="text-right font-semibold text-paper">{site.legalName}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-paper/15 pb-2">
                  <dt className="text-paper/55">УНП</dt>
                  <dd className="text-right font-semibold text-paper">{site.unp}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-paper/55">Формат</dt>
                  <dd className="text-right font-semibold text-paper">{site.region}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Section>

      <ReviewsBlock />

      {/* CTA */}
      <Section tone="violet" spacing="compact">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[26px] font-bold leading-[1.08] text-paper sm:text-3xl lg:text-[38px]">
              Покажем, как это работает на ваших цифрах
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-paper/75">
              Пришлите ссылку на сайт и расскажите про продукт — за один созвон разберём, где вы теряете заявки и
              что имеет смысл запускать первым.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Button href="#lead" variant="light" size="lg" arrow className="w-full justify-between lg:w-auto">
              Оставить заявку
            </Button>
            <Button
              href={site.phoneHref}
              variant="ghost"
              className="w-full justify-between px-0 text-paper hover:text-lilac lg:w-auto"
            >
              {site.phone}
            </Button>
          </div>
        </div>
      </Section>

      {/* форма заявки */}
      <Section id="lead" tone="surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              number="06"
              label="Заявка"
              title="Оставьте имя и телефон"
              lead="Всего два поля — свяжемся онлайн в день обращения, зададим несколько вопросов и в течение двух дней пришлём план с бюджетом и сроками."
            />
            <ol className="mt-8 border-t border-line">
              {[
                'Отвечаем в день обращения.',
                'Короткий онлайн-созвон на 20–40 минут: продукт, география, бюджет.',
                'Присылаем план и смету — без обязательств и предоплат за консультацию.',
                'Договор и запуск занимают 3–5 рабочих дней.',
              ].map((step, index) => (
                <li key={step} className="flex gap-4 border-b border-line py-4">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[15px] leading-relaxed text-graphite">{step}</p>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
              <a href={site.phoneHref} className="font-display font-bold text-ink transition-colors hover:text-primary-deep">
                {site.phone}
              </a>
              <a
                href={site.telegram.href}
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-graphite transition-colors hover:text-primary"
              >
                {site.telegram.label}
              </a>
              <a
                href={site.viber.href}
                className="font-semibold text-graphite transition-colors hover:text-primary"
              >
                {site.viber.label}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadForm
              title="Быстрая заявка"
              description="Оставьте имя и номер телефона — свяжемся онлайн, уточним задачу и предложим рабочий план."
              source="Страница о нас"
            />
          </div>
        </div>
      </Section>
    </>
  )
}
