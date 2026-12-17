import { useState } from 'react'
import { site } from '../../data/site.js'
import ArrowLink from '../../components/ui/ArrowLink.jsx'
import Button from '../../components/ui/Button.jsx'
import LeadForm from '../../components/forms/LeadForm.jsx'
import PageIntro from '../../components/ui/PageIntro.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import Section from '../../components/ui/Section.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import SectionLabel from '../../components/ui/SectionLabel.jsx'
import Ticker from '../../components/ui/Ticker.jsx'

// /contacts — form-first layout spotlighting the two-field lead form (name &
// phone), direct remote channels across Belarus without any physical office or
// map, legal entity details (ООО "ЭНДЭМ") and remote-work FAQ.

const channels = [
  {
    label: 'Телефон',
    value: site.phone,
    href: site.phoneHref,
    note: `${site.responseTime}. Если заняты на созвоне — перезвоним сами.`,
  },
  {
    label: 'E-mail',
    value: site.email,
    href: `mailto:${site.email}`,
    note: 'Для смет, договоров и закрывающих документов. Присылайте ссылку на сайт и короткое описание задачи.',
  },
]

const remotePrinciples = [
  {
    title: 'Созвоны без поездок',
    text: 'Обсуждаем проект в Google Meet, Zoom или по телефону — экономим ваше и наше время.',
  },
  {
    title: 'ЭДО или почта для договора',
    text: 'Подписываем договор с юрлицами и ИП дистанционно через ЭДО или отправляем оригиналы почтой.',
  },
  {
    title: 'Еженедельные отчёты онлайн',
    text: 'Каждый понедельник присылаем таблицу в Telegram или на почту: расход, заявки, цена заявки и план.',
  },
]

const cities = [
  'Минск',
  'Гомель',
  'Брест',
  'Гродно',
  'Витебск',
  'Могилёв',
  'Бобруйск',
  'Молодечно',
  'Солигорск',
  'Барановичи',
  'Пинск',
  'Лида',
]

const faq = [
  {
    question: 'Вы работаете без офиса по всей Беларуси?',
    answer:
      'Да, у нас нет физического офиса — вся команда работает онлайн, и это позволяет держать фокус на результате без лишних издержек. Созвоны, брифинг, согласование макетов и отчёты проходят удалённо, а по всей Беларуси мы одинаково работаем с компаниями из Минска, областных центров и небольших городов.',
  },
  {
    question: 'Почему в форме только имя и телефон?',
    answer:
      'Чтобы вы не тратили время на длинные анкеты. Оставьте имя и номер телефона — мы свяжемся в день обращения, зададим 5–7 точных вопросов о продукте и нише в разговоре или в мессенджере и подготовим расчёт.',
  },
  {
    question: 'Можно ли начать с небольшого рекламного бюджета?',
    answer:
      'Да. Мы не берём проект, если на бюджете нельзя собрать статистику: обычно начинаем с одной площадки и одного направления — например, только Instagram или только поиск в Google. Через 3–4 недели видно цену заявки, и уже по ней решаем, куда добавлять бюджет.',
  },
  {
    question: 'Что нужно от нас для старта?',
    answer:
      'Доступы к рекламным кабинетам (или готовность создать новые), доступ к сайту или административной панели, информация о продукте, ценах и географии продаж. Всё остальное — семантику, креативы, аналитику — собираем сами.',
  },
  {
    question: 'Кому принадлежат рекламные кабинеты и сайт после работы?',
    answer:
      'Вам. Мы работаем из ваших кабинетов и не привязываем аккаунты к агентству. По сайту передаём доступы, исходники и документацию: если решите вести рекламу своими силами, ничего не «отвалится».',
  },
  {
    question: 'Как происходит оплата и подписание договора?',
    answer:
      'Работаем официально по договору с юрлицами и ИП (ООО "ЭНДЭМ"). Договор и закрывающие документы подписываем через ЭДО или обмениваемся оригиналами по почте. Стоимость работы агентства фиксируется по счёту раз в месяц, а рекламный бюджет вы оплачиваете платформам напрямую.',
  },
]

function ChannelCard({ label, value, href, note }) {
  return (
    <div className="flex h-full flex-col justify-between border border-line bg-paper p-6 transition-colors duration-200 hover:border-ink sm:p-7">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-graphite">{label}</p>
        <a
          href={href}
          className="mt-3 block font-display text-xl font-bold leading-snug text-ink transition-colors hover:text-primary-deep sm:text-2xl"
        >
          {value}
        </a>
      </div>
      {note ? <p className="mt-4 text-[14px] leading-relaxed text-graphite">{note}</p> : null}
    </div>
  )
}

function FaqItem({ item, index, open, onToggle }) {
  const panelId = `faq-panel-${index}`
  const buttonId = `faq-button-${index}`
  return (
    <div className="border-b border-paper/20">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-lilac focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
        >
          <span className="flex gap-4">
            <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-paper/45">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="font-display text-[17px] font-bold leading-snug text-paper sm:text-lg">
              {item.question}
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`mt-0.5 shrink-0 font-display text-xl leading-none text-paper transition-transform duration-200 ${
              open ? 'rotate-45' : ''
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <p className="max-w-3xl pb-6 pl-9 text-[15px] leading-relaxed text-paper/70">{item.answer}</p>
      </div>
    </div>
  )
}

export default function ContactsPage() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <>
      <PageIntro
        number="05"
        label="Контакты и заявка"
        title="Оставьте имя и телефон — свяжемся онлайн и обсудим задачу"
        lead="Работаем полностью онлайн по всей Беларуси, без офиса и лишних встреч. Заполните форму из двух полей — ответим в день обращения, разберём ваш проект и подготовим план."
        meta={[
          { label: 'Формат', value: site.region },
          { label: 'Телефон', value: site.phone },
          { label: 'E-mail', value: site.email },
          { label: 'Юрлицо', value: site.legalName },
        ]}
        action={
          <Button href="#lead" arrow>
            Оставить заявку
          </Button>
        }
        numeral="05"
      />

      <Ticker items={['Онлайн по всей Беларуси', 'Минск', 'Гомель', 'Брест', 'Гродно', 'Витебск', 'Могилёв']} />

      {/* 01 — форма обратной связи (главный фокус страницы) */}
      <Section id="lead" tone="surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              number="01"
              label="Форма заявки"
              title="Оставьте имя и номер телефона"
              lead="Форма занимает 15 секунд — без длинных брифов и обязательных анкет. Просто оставьте контакт, а детали мы уточним в удобном вам формате."
            />
            <ol className="mt-8 border-t border-line">
              {[
                'Вы оставляете имя и номер телефона в форме справа.',
                'Мы связываемся с вами в день обращения — по телефону, в Telegram или Viber.',
                'На коротком онлайн-созвоне задаём 5–7 вопросов о продукте, нише и географии.',
                'В течение двух дней присылаем план, смету и сроки запуска по договору.',
              ].map((step, index) => (
                <li key={step} className="flex gap-4 border-b border-line py-4">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[15px] leading-relaxed text-graphite">{step}</p>
                </li>
              ))}
            </ol>

            <p className="mt-6 max-w-md border-l-2 border-primary pl-4 text-[13px] leading-relaxed text-graphite">
              Консультация бесплатная и ни к чему не обязывает. Работаем официально с юрлицами и ИП по всей
              Беларуси.
            </p>
          </div>

          <div className="lg:col-span-7">
            <LeadForm
              title="Быстрая заявка"
              description="Укажите только имя и телефон — свяжемся онлайн, обсудим задачу и подскажем, с чего лучше начать."
              source="Страница контактов"
            />
          </div>
        </div>
      </Section>

      {/* 02 — прямые способы связи */}
      <Section tone="paper">
        <SectionLabel number="02" label="Прямая связь" />
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:mt-7 lg:gap-6">
          {channels.map((channel, index) => (
            <Reveal key={channel.label} delay={index * 70}>
              <ChannelCard {...channel} />
            </Reveal>
          ))}

          <Reveal delay={140}>
            <div className="flex h-full flex-col justify-between border border-line bg-paper p-6 transition-colors duration-200 hover:border-ink sm:p-7">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-graphite">Мессенджеры</p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={site.telegram.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-ink/15 px-4 py-3 font-semibold text-ink transition-colors hover:border-primary hover:bg-primary hover:text-paper"
                  >
                    <span>{site.telegram.label}</span>
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                  <a
                    href={site.viber.href}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-ink/15 px-4 py-3 font-semibold text-ink transition-colors hover:border-primary hover:bg-primary hover:text-paper"
                  >
                    <span>{site.viber.label}</span>
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-graphite">
                Быстрее всего — в Telegram: там же отправляем скриншоты отчётов и макеты на согласование.
              </p>
            </div>
          </Reveal>

          <Reveal delay={210}>
            <div className="flex h-full flex-col justify-between border border-line bg-surface p-6 transition-colors duration-200 hover:border-ink sm:p-7">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-graphite">Реквизиты и формат</p>
                <p className="mt-3 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                  {site.legalName}
                </p>
                <p className="mt-2 text-[14px] font-semibold text-ink">УНП {site.unp}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-graphite">
                  {site.workFormat}. Документы — через ЭДО или по почте.
                </p>
              </div>
              <div className="mt-5">
                <Button href="#lead" variant="outline" arrow className="w-full justify-between sm:w-auto">
                  Оставить заявку
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 03 — онлайн-формат и география */}
      <Section tone="surface">
        <SectionHeading
          number="03"
          label="Онлайн-формат и география"
          title="Работаем удалённо по всей Беларуси"
          lead="У нас нет физического офиса — все процессы настроены для онлайн-работы. Вы не тратите время на дорогу, а получаете прямой контакт с командой и понятные отчёты каждую неделю."
          action={<ArrowLink href="#lead">Перейти к форме заявки</ArrowLink>}
        />

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionLabel number="03.1" label="Как проходит онлайн-работа" />
            <ul className="mt-4 border-t-2 border-ink">
              {remotePrinciples.map((item, index) => (
                <li key={item.title} className="flex gap-4 border-b border-line py-4">
                  <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="font-display text-[16px] font-bold text-ink">{item.title}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-graphite">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-l-2 border-primary pl-5">
              <p className="font-display text-lg font-bold text-ink">{site.responseTime}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-graphite">
                Все заявки с сайта сохраняются и сразу передаются специалисту — ответим и в будни, и в выходные.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionLabel number="03.2" label="Города Беларуси" />
            <div className="mt-4 flex flex-wrap gap-2 border-t-2 border-ink pt-5">
              {cities.map((city) => (
                <span
                  key={city}
                  className="border border-ink/15 bg-paper px-3 py-1.5 text-[13px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary-deep"
                >
                  {city}
                </span>
              ))}
              <span className="bg-primary px-3 py-1.5 text-[13px] font-semibold text-paper">и ещё 40+ городов</span>
            </div>
            <div className="mt-6 border border-line bg-paper p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-graphite">Работа по договору</p>
              <p className="mt-3 font-display text-xl font-bold leading-snug text-ink">
                {site.legalName} · УНП {site.unp}
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-graphite">
                Работаем с юридическими лицами и ИП по всей стране. Заполните форму заявки, чтобы получить пример
                договора и расчёт под ваш проект.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href="#lead" arrow>
                  Оставить заявку
                </Button>
                <Button href={site.phoneHref} variant="outline">
                  {site.phone}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 04 — вопросы */}
      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              number="04"
              dark
              label="Вопросы"
              title="Что обычно спрашивают перед стартом"
              lead="Шесть вопросов об онлайн-формате, бюджете и договоре. Если вашего здесь нет — оставьте номер в форме выше, всё расскажем."
            />
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
              <ArrowLink href="#lead" dark>
                Заполнить форму
              </ArrowLink>
              <ArrowLink href={site.telegram.href} dark>
                Написать в Telegram
              </ArrowLink>
              <ArrowLink href={site.viber.href} dark>
                Написать в Viber
              </ArrowLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="border-t border-paper/20">
              {faq.map((item, index) => (
                <FaqItem
                  key={item.question}
                  item={item}
                  index={index}
                  open={openFaq === index}
                  onToggle={() => setOpenFaq((current) => (current === index ? null : index))}
                />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 05 — финальный CTA */}
      <Section tone="violet" spacing="compact">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[26px] font-bold leading-[1.08] text-paper sm:text-3xl lg:text-[38px]">
              Заполните форму из двух полей — этого достаточно для старта
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-paper/75">
              Оставьте имя и телефон, и уже на первом созвоне станет понятно, какие площадки дадут заявки быстрее и
              какой бюджет имеет смысл закладывать.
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
    </>
  )
}
