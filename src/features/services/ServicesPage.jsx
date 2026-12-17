import { niches, site } from '../../data/site.js'
import ArrowLink from '../../components/ui/ArrowLink.jsx'
import Button from '../../components/ui/Button.jsx'
import PageIntro from '../../components/ui/PageIntro.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import Section from '../../components/ui/Section.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Ticker from '../../components/ui/Ticker.jsx'
import {
  PricingNote,
  ServiceGroups,
  ServiceLeadSection,
  ServiceLoadError,
  ServicePageSkeleton,
  ServicePriceTable,
  useServices,
} from './serviceSections.jsx'

const tickerItems = [...niches, 'Работаем по всей Беларуси', 'По договору']

// /services — the hub: three groups of services, a price table, the budget
// breakdown and the lead form. Every row links to its own service page.
export default function ServicesPage() {
  const { services, state, retry } = useServices()
  const ready = state === 'ready' && services.length > 0

  return (
    <>
      <PageIntro
        number="01"
        label="Услуги"
        title="Реклама и сайты, которые приводят заявки"
        lead="Таргет в Instagram и TikTok, контекст в Google Ads и Яндекс Директе, разработка сайтов под ключ. Пять услуг, одна логика: считаем не показы, а цену заявки."
        meta={[
          { label: 'Работаем', value: 'по всей Беларуси' },
          { label: 'Договор', value: 'с юрлицами и ИП' },
          { label: 'Старт', value: '3–5 рабочих дней' },
          { label: 'Отчёты', value: 'каждую неделю' },
        ]}
        action={
          <Button href="#lead" arrow>
            Оставить заявку
          </Button>
        }
        numeral="5"
      />

      <Ticker items={tickerItems} tone="violet" />

      {state === 'loading' ? <ServicePageSkeleton /> : null}
      {state === 'error' ? <ServiceLoadError onRetry={retry} /> : null}

      {ready ? (
        <>
          <Section tone="paper">
            <SectionHeading
              number="02"
              label="Направления"
              title="Пять услуг в трёх направлениях"
              lead="Таргет и контекст продают то, что уже есть. Разработка сайтов нужна, когда рекламе некуда вести трафик — тогда мы собираем страницу и сразу запускаем на неё кампании."
              action={<ArrowLink to="/cases">Кейсы по нишам</ArrowLink>}
            />
            <div className="mt-10 lg:mt-14">
              <ServiceGroups services={services} />
            </div>
          </Section>

          <Section tone="surface">
            <SectionHeading
              number="03"
              label="Стоимость"
              title="Сколько стоит работа"
              lead="Цены — за работу агентства и указаны без рекламного бюджета. Точную смету присылаем после брифа: она зависит от количества кампаний, площадок и объёма креативов."
            />
            <ServicePriceTable services={services} />
            <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-[15px] leading-relaxed text-graphite">
                Первый месяц можно начать с одной площадки и одного направления — так дешевле
                проверить гипотезу, прежде чем вкладываться в полный комплекс.
              </p>
              <ArrowLink href={site.phoneHref}>Позвонить: {site.phone}</ArrowLink>
            </div>
          </Section>

          <Section tone="paper">
            <SectionHeading
              number="04"
              label="Бюджет"
              title="Из чего складывается стоимость"
              lead="Три части, про которые спрашивают на первом созвоне. Мы раскладываем их до старта, чтобы не было сюрпризов в середине месяца."
            />
            <div className="mt-10 lg:mt-12">
              <PricingNote />
            </div>
          </Section>

          <Section tone="violet" spacing="compact">
            <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <h2 className="font-display text-[26px] font-bold leading-[1.08] text-paper sm:text-3xl lg:text-[38px]">
                  Не знаете, с какой услуги начать?
                </h2>
                <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-paper/75">
                  Расскажите о продукте, географии и бюджете — за один созвон предложим, что даст
                  заявки быстрее, а что можно отложить до второго этапа.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5 lg:col-span-5 lg:justify-end">
                <Button href="#lead" variant="light" size="lg" arrow>
                  Собрать план
                </Button>
                <a
                  href={site.phoneHref}
                  className="font-display text-sm font-bold text-paper underline decoration-paper/40 decoration-1 underline-offset-4 transition-colors hover:decoration-paper"
                >
                  {site.phone}
                </a>
              </div>
            </Reveal>
          </Section>

          <ServiceLeadSection
            number="05"
            label="Заявка"
            title="Оставьте имя и телефон"
            description="Свяжемся онлайн и вернёмся с планом: какие кампании запускаем, что делаем с сайтом и сколько это стоит. Консультация бесплатная, договор — по желанию."
            source="Страница услуг"
          />
        </>
      ) : null}
    </>
  )
}
