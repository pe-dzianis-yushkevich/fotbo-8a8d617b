import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { list } from '../../services/api.js'
import { niches, site } from '../../data/site.js'
import ArrowLink from '../../components/ui/ArrowLink.jsx'
import Section from '../../components/ui/Section.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import Ticker from '../../components/ui/Ticker.jsx'
import {
  RelatedCases,
  ServiceHero,
  ServiceLeadSection,
  ServiceLoadError,
  ServiceNotFound,
  ServiceOverview,
  ServicePageSkeleton,
  ServicePlatforms,
  ServiceProcess,
  ServiceReview,
  WhatYouGet,
  useServices,
} from './serviceSections.jsx'

// /services/:slug — one page per service, everything rendered from db.json:
// hero with price and platforms, description, deliverables, process, the
// platforms block, matching cases, the matching review and the lead form.
export default function ServiceDetailPage() {
  const { slug } = useParams()
  const { services, state, retry } = useServices()
  const [cases, setCases] = useState([])
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    let alive = true
    Promise.all([list('cases').catch(() => []), list('reviews').catch(() => [])]).then(
      ([caseRows, reviewRows]) => {
        if (!alive) return
        setCases(Array.isArray(caseRows) ? caseRows : [])
        setReviews(Array.isArray(reviewRows) ? reviewRows : [])
      },
    )
    return () => {
      alive = false
    }
  }, [])

  if (state === 'loading') return <ServicePageSkeleton />
  if (state === 'error') return <ServiceLoadError onRetry={retry} />

  const index = services.findIndex((item) => item.slug === slug)
  const service = index >= 0 ? services[index] : null

  if (!service) return <ServiceNotFound />

  const relatedCases = cases.filter((item) => (item.serviceSlugs || []).includes(slug)).slice(0, 3)
  const serviceReviews = reviews.filter((review) => review.serviceSlug === slug)

  const others = services.filter((item) => item.slug !== slug)
  const alternatives = [
    ...others.filter((item) => item.group === service.group),
    ...others.filter((item) => item.group !== service.group),
  ]
    .slice(0, 4)
    .map((item) => ({ to: `/services/${item.slug}`, label: item.title }))

  return (
    <>
      <ServiceHero service={service} index={index + 1} total={services.length} />

      <Ticker items={[service.groupTitle, ...niches]} tone="violet" />

      <Section tone="paper">
        <SectionHeading
          number="02"
          label="О услуге"
          title={`${service.title}: что и зачем делаем`}
          lead={service.summary}
        />
        <div className="mt-10 lg:mt-12">
          <ServiceOverview service={service} />
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading
          number="03"
          label="Что входит"
          title="Что входит в работу"
          lead="Такой список фиксируем в договоре до старта — вы заранее видите объём работ и не доплачиваете за то, что считали частью услуги."
        />
        <div className="mt-10 lg:mt-12">
          <WhatYouGet service={service} />
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          number="04"
          label="Процесс"
          title="Как проходит работа"
          lead="Пять шагов от брифа до отчёта. На каждом этапе вы знаете, что происходит и что нужно от вас."
        />
        <div className="mt-10 lg:mt-12">
          <ServiceProcess service={service} />
        </div>
      </Section>

      <Section tone="ink">
        <SectionHeading
          dark
          number="05"
          label="Площадки"
          title="Где работаем и что нужно для старта"
          lead="Мы работаем в ваших кабинетах и на ваше юрлицо. Это значит, что история кампаний, аудитории и статистика навсегда остаются вашими."
        />
        <div className="mt-10 lg:mt-12">
          <ServicePlatforms service={service} />
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading
          number="06"
          label="Кейсы"
          title="Похожие задачи"
          lead="Несколько проектов, где мы решали задачу этой услугой: что было до, что сделали и что получилось в цифрах."
          action={<ArrowLink to="/cases">Все кейсы</ArrowLink>}
        />
        <div className="mt-10 lg:mt-12">
          {relatedCases.length ? (
            <RelatedCases cases={relatedCases} />
          ) : (
            <div className="flex flex-col gap-4 border-y border-line py-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-[15px] leading-relaxed text-graphite">
                По этой услуге кейс ещё в работе. Посмотрите другие ниши — принцип тот же: считаем
                цену заявки, а не показы.
              </p>
              <ArrowLink to="/cases">Смотреть все кейсы</ArrowLink>
            </div>
          )}
        </div>
      </Section>

      {serviceReviews.length ? (
        <Section tone="lilac">
          <SectionHeading
            number="07"
            label="Отзыв"
            title="Что говорят клиенты"
            lead="Работаем по договору: отчёт раз в неделю, цифры в таблице, которую можно открыть без нас. Нужна рекомендация — дадим контакты клиентов, у которых можно спросить напрямую."
          />
          <div className="mt-10 lg:mt-12">
            <ServiceReview reviews={serviceReviews} />
          </div>
        </Section>
      ) : null}

      <ServiceLeadSection
        number="08"
        label="Заявка"
        title="Оставьте имя и телефон"
        description="Свяжемся с вами онлайн, зададим несколько вопросов о продукте и бюджете — и в течение двух дней пришлём план с кампаниями, сметой и сроками."
        serviceSlug={service.slug}
        source={`Услуга: ${service.title}`}
        alternatives={alternatives}
      />

      <Section tone="paper" spacing="compact">
        <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-graphite">
            Удобнее обсудить голосом? Позвоните — {site.responseTime.toLowerCase()}.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <ArrowLink href="#lead">Заполнить форму</ArrowLink>
            <ArrowLink href={site.phoneHref}>{site.phone}</ArrowLink>
            <ArrowLink to="/contacts">Все контакты</ArrowLink>
          </div>
        </div>
      </Section>
    </>
  )
}
