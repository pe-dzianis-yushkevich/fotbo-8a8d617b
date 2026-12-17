import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { list } from '../../services/api.js'
import { site } from '../../data/site.js'
import Container from '../../components/ui/Container.jsx'
import Section from '../../components/ui/Section.jsx'
import Button from '../../components/ui/Button.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import Tag from '../../components/ui/Tag.jsx'
import SectionLabel from '../../components/ui/SectionLabel.jsx'
import ArrowLink from '../../components/ui/ArrowLink.jsx'
import ProjectGallery from './ProjectGallery.jsx'

export default function ProjectPage() {
  const { slug } = useParams()
  const [projects, setProjects] = useState([])
  const [services, setServices] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let alive = true
    setStatus('loading')

    Promise.all([list('projects'), list('services').catch(() => [])])
      .then(([projectRows, serviceRows]) => {
        if (!alive) return
        setProjects(Array.isArray(projectRows) ? projectRows : [])
        setServices(Array.isArray(serviceRows) ? serviceRows : [])
        setStatus('ready')
      })
      .catch(() => {
        if (alive) setStatus('error')
      })

    return () => {
      alive = false
    }
  }, [slug])

  const project = useMemo(
    () => projects.find((item) => item.slug === slug || item.id === slug) || null,
    [projects, slug],
  )

  const serviceTitles = useMemo(
    () => Object.fromEntries(services.map((service) => [service.slug, service.title])),
    [services],
  )

  const nextProject = useMemo(() => {
    if (!project || projects.length < 2) return null
    const index = projects.findIndex((item) => item.id === project.id)
    return projects[(index + 1) % projects.length]
  }, [project, projects])

  if (status === 'loading') {
    return (
      <Section tone="paper" spacing="large">
        <div className="animate-pulse space-y-6">
          <div className="h-3 w-32 bg-surface" />
          <div className="h-12 w-2/3 bg-surface" />
          <div className="aspect-[16/9] w-full bg-surface" />
        </div>
      </Section>
    )
  }

  if (status === 'error') {
    return (
      <Section tone="paper" spacing="large">
        <SectionLabel number="03" label="Портфолио" />
        <h1 className="mt-5 font-display text-4xl font-bold text-ink">Не удалось загрузить проект</h1>
        <p className="mt-4 max-w-xl text-[17px] text-graphite">
          Данные лежат на нашем сервере — попробуйте обновить страницу через минуту.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/portfolio" variant="outline">
            Все проекты
          </Button>
          <Button to="/contacts" arrow>
            Написать нам
          </Button>
        </div>
      </Section>
    )
  }

  if (!project) {
    return (
      <Section tone="paper" spacing="large">
        <SectionLabel number="03" label="Портфолио" />
        <h1 className="mt-5 font-display text-4xl font-bold text-ink sm:text-5xl">Такого проекта нет</h1>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-graphite">
          Возможно, ссылка устарела или проект переехал в архив. Посмотрите остальные работы — там пять сайтов под
          ключ в разных нишах.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/portfolio" arrow>
            Все проекты
          </Button>
          <Button to="/contacts" variant="outline">
            Обсудить свой сайт
          </Button>
        </div>
      </Section>
    )
  }

  return (
    <>
      <section className="border-b border-line bg-paper">
        <Container className="py-8 lg:py-12">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-graphite transition-colors hover:text-primary"
          >
            <span aria-hidden="true">←</span> Портфолио
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Tag>{project.niche}</Tag>
                <Tag tone="outline">{project.year}</Tag>
                {project.isDemo ? <Tag tone="ink">демо-проект</Tag> : null}
              </div>
              <h1 className="mt-4 font-display text-[30px] font-extrabold leading-[1.02] text-ink sm:text-5xl lg:text-[56px]">
                {project.title}
              </h1>
              <p className="mt-4 text-[17px] text-graphite">{project.client}</p>
            </div>

            <div className="lg:col-span-5 lg:pt-2">
              <dl className="border-t-2 border-ink">
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3 text-sm">
                  <dt className="text-graphite">Клиент</dt>
                  <dd className="text-right font-semibold text-ink">{project.client}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3 text-sm">
                  <dt className="text-graphite">Ниша</dt>
                  <dd className="font-semibold text-ink">{project.niche}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3 text-sm">
                  <dt className="text-graphite">Год</dt>
                  <dd className="font-semibold tabular-nums text-ink">{project.year}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3 text-sm">
                  <dt className="text-graphite">Домен</dt>
                  <dd className="font-semibold text-primary">{project.url}</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-graphite">Услуги:</span>
                {project.serviceSlugs.map((serviceSlug) => (
                  <Link
                    key={serviceSlug}
                    to={`/services/${serviceSlug}`}
                    className="text-[13px] font-bold text-ink underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary"
                  >
                    {serviceTitles[serviceSlug] || serviceSlug}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-10 lg:mt-14">
            <span aria-hidden="true" className="absolute -left-3 -top-3 hidden h-full w-full border border-primary/40 sm:block" />
            <div className="relative aspect-[16/9] overflow-hidden bg-surface">
              <img
                src={project.coverImage}
                alt={project.title}
                width={940}
                height={529}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <Section tone="paper">
        <div className="grid gap-8 border-t-2 border-ink pt-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <SectionLabel number="01" label="Задача и решение" />
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-9">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">С чем пришёл клиент</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-graphite">{project.task}</p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-ink">Что сделали</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-graphite">{project.solution}</p>
            </div>
          </div>
        </div>

        {project.stack?.length ? (
          <div className="mt-10 grid gap-4 border-t border-line pt-5 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <SectionLabel label="Стек и инструменты" />
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-9">
              {project.stack.map((item) => (
                <Tag key={item} tone="outline">
                  {item}
                </Tag>
              ))}
            </div>
          </div>
        ) : null}
      </Section>

      <Section tone="surface">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <SectionLabel number="02" label="Экраны проекта" />
          <p className="text-[13px] text-graphite">Нажмите на экран, чтобы рассмотреть детали.</p>
        </div>
        <Reveal className="mt-8">
          <ProjectGallery
            screenshots={(project.screenshots || []).filter((src) => src !== project.coverImage)}
            title={project.title}
          />
        </Reveal>
      </Section>

      <Section tone="violet" containerClassName="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <SectionLabel number="03" label="Результат" dark />
        </div>
        <div className="lg:col-span-9">
          <p className="font-display text-[22px] font-bold leading-[1.25] text-paper sm:text-3xl lg:text-[36px]">
            {project.result}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="light" to="/contacts" arrow>
              Хочу такой сайт
            </Button>
            <Button variant="ghost" to="/cases" className="justify-between px-0 text-paper hover:text-lilac">
              Кейсы по рекламе
            </Button>
          </div>
        </div>
      </Section>

      {nextProject ? (
        <Section tone="paper" spacing="compact">
          <Link
            to={`/portfolio/${nextProject.slug}`}
            className="group grid items-center gap-5 border border-line p-5 transition-colors duration-200 hover:border-ink hover:bg-lilac/40 sm:grid-cols-12 sm:p-6"
          >
            <div className="sm:col-span-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-graphite">Следующий проект</span>
            </div>
            <div className="flex items-center gap-4 sm:col-span-9">
              <div className="hidden h-16 w-24 shrink-0 overflow-hidden bg-surface sm:block">
                <img
                  src={nextProject.coverImage}
                  alt={nextProject.title}
                  width={96}
                  height={64}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg font-bold text-ink sm:text-xl">{nextProject.title}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-graphite">
                  {nextProject.niche} · {nextProject.year}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="text-xl text-ink transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary"
              >
                →
              </span>
            </div>
          </Link>
        </Section>
      ) : null}

      <Section tone="ink" containerClassName="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel number="04" label="Обсудить проект" dark />
          <h2 className="mt-5 font-display text-[28px] font-bold leading-[1.05] sm:text-4xl lg:text-[44px]">
            Соберём такой же сайт для вашей компании
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-paper/70">
            Покажем структуру, сроки и смету до договора. Работаем с юридическими лицами и ИП по всей Беларуси.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
          <Button to="/contacts" size="lg" arrow className="w-full justify-between lg:w-auto">
            Оставить заявку
          </Button>
          <ArrowLink href={site.phoneHref} dark className="lg:justify-end">
            {site.phone}
          </ArrowLink>
        </div>
      </Section>
    </>
  )
}
