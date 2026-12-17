import { useEffect, useMemo, useState } from 'react'
import { list } from '../../services/api.js'
import { niches as knownNiches, site } from '../../data/site.js'
import PageIntro from '../../components/ui/PageIntro.jsx'
import Section from '../../components/ui/Section.jsx'
import Button from '../../components/ui/Button.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import Ticker from '../../components/ui/Ticker.jsx'
import SectionLabel from '../../components/ui/SectionLabel.jsx'
import CaseFilters from './CaseFilters.jsx'
import CaseCard from './CaseCard.jsx'

const ALL = 'all'

function SkeletonCard() {
  return (
    <div className="animate-pulse border border-line bg-paper">
      <div className="aspect-[16/10] bg-surface" />
      <div className="space-y-3 p-6">
        <div className="h-2.5 w-24 bg-surface" />
        <div className="h-5 w-4/5 bg-surface" />
        <div className="h-5 w-2/3 bg-surface" />
        <div className="h-14 w-full bg-surface" />
      </div>
    </div>
  )
}

function EmptyState({ niche, onReset }) {
  return (
    <div className="col-span-full flex flex-col items-start gap-5 border border-dashed border-ink/25 bg-surface p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-5">
        <span
          aria-hidden="true"
          className="hidden select-none font-display text-6xl font-extrabold leading-none outline-ink sm:block"
        >
          0
        </span>
        <div>
          <h3 className="font-display text-2xl font-bold text-ink">В нише «{niche}» кейсов пока нет</h3>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-graphite">
            Мы публикуем только проекты, по которым есть цифры до и после. Посмотрите остальные ниши — или
            расскажите о своей задаче: подскажем, что реально проверить на первом бюджете.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={onReset}>
          Показать все кейсы
        </Button>
        <Button to="/contacts" arrow>
          Обсудить задачу
        </Button>
      </div>
    </div>
  )
}

export default function CasesPage() {
  const [cases, setCases] = useState([])
  const [services, setServices] = useState([])
  const [status, setStatus] = useState('loading')
  const [niche, setNiche] = useState(ALL)
  const [openSlug, setOpenSlug] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    setStatus('loading')

    Promise.all([list('cases'), list('services').catch(() => [])])
      .then(([caseRows, serviceRows]) => {
        if (!alive) return
        setCases(Array.isArray(caseRows) ? caseRows : [])
        setServices(Array.isArray(serviceRows) ? serviceRows : [])
        setStatus('ready')
      })
      .catch(() => {
        if (alive) setStatus('error')
      })

    return () => {
      alive = false
    }
  }, [attempt])

  const serviceTitles = useMemo(
    () => Object.fromEntries(services.map((service) => [service.slug, service.title])),
    [services],
  )

  // Niche list is derived from the real cases, ordered by the known site list
  // so the chips never jump around between visits.
  const options = useMemo(() => {
    const counts = new Map()
    cases.forEach((item) => counts.set(item.niche, (counts.get(item.niche) || 0) + 1))
    const ordered = [...counts.keys()].sort((a, b) => {
      const ai = knownNiches.indexOf(a)
      const bi = knownNiches.indexOf(b)
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
    })
    return [
      { value: ALL, label: 'Все кейсы', count: cases.length },
      ...ordered.map((name) => ({ value: name, label: name, count: counts.get(name) })),
    ]
  }, [cases])

  const shown = useMemo(
    () => (niche === ALL ? cases : cases.filter((item) => item.niche === niche)),
    [cases, niche],
  )

  const toggle = (slug) => setOpenSlug((current) => (current === slug ? null : slug))

  return (
    <>
      <PageIntro
        number="02"
        label="Кейсы"
        title="Кейсы: цифры до и после, а не красивые обещания"
        lead="Шесть проектов в разных нишах — от магазина обуви до стоматологии. В каждом видно задачу, что именно мы изменили и как это отразилось на заявках и выручке."
        meta={[
          { label: 'Кейсов в архиве', value: cases.length || '—' },
          { label: 'Ниш', value: options.length > 1 ? options.length - 1 : '—' },
          { label: 'Отчётность', value: 'каждую неделю' },
        ]}
        action={
          <p className="border-l-2 border-primary pl-4 text-sm leading-relaxed text-graphite">
            Работаем по договору с юридическими лицами и ИП по всей Беларуси.
          </p>
        }
        numeral="02"
      />

      <CaseFilters
        options={options}
        active={niche}
        onChange={(value) => {
          setNiche(value)
          setOpenSlug(null)
        }}
        total={cases.length}
        shown={shown.length}
      />

      <Section tone="paper">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <SectionLabel number="01" label={niche === ALL ? 'Все ниши' : `Ниша: ${niche}`} />
          <p className="text-[13px] text-graphite">
            Нажмите «Читать кейс» — задача и решение раскроются прямо в карточке.
          </p>
        </div>

        {status === 'loading' ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : status === 'error' ? (
          <div className="mt-8 flex flex-col items-start gap-4 border border-dashed border-ink/25 bg-surface p-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[15px] text-ink">
              Не удалось загрузить кейсы. Проверьте соединение — данные лежат на нашем сервере.
            </p>
            <Button variant="outline" onClick={() => setAttempt((value) => value + 1)}>
              Попробовать снова
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
              {shown.map((item, index) => (
                <Reveal key={item.id} delay={(index % 2) * 80}>
                  <CaseCard
                    item={item}
                    index={cases.indexOf(item)}
                    open={openSlug === item.slug}
                    onToggle={() => toggle(item.slug)}
                    serviceTitles={serviceTitles}
                  />
                </Reveal>
              ))}
              {shown.length === 0 ? <EmptyState niche={niche} onReset={() => setNiche(ALL)} /> : null}
            </div>

            <p className="mt-8 max-w-3xl border-t border-line pt-4 text-[12px] leading-relaxed text-graphite">
              Кейсы в архиве — демонстрационные примеры с реальной структурой отчёта. На сайте вашего агентства
              они заменяются вашими проектами по мере публикации.
            </p>
          </>
        )}
      </Section>

      <Ticker
        items={['E-commerce', 'Медицина', 'Красота', 'HoReCa', 'Образование', 'Авто', 'Спорт', 'Строительство']}
      />

      <Section tone="violet" containerClassName="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionLabel number="02" label="Следующий шаг" dark />
          <h2 className="mt-5 font-display text-[28px] font-bold leading-[1.05] sm:text-4xl lg:text-[46px]">
            Хотите посчитать, что даст реклама в вашей нише?
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-paper/80">
            Расскажите про продукт и средний чек — пришлём план на первый месяц с бюджетом, гипотезами и ценой
            заявки, к которой будем стремиться.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
          <Button variant="light" to="/contacts" size="lg" arrow className="w-full justify-between lg:w-auto">
            Обсудить проект
          </Button>
          <Button
            variant="ghost"
            href={site.phoneHref}
            className="w-full justify-between px-0 text-paper hover:text-lilac lg:w-auto"
          >
            {site.phone}
          </Button>
        </div>
      </Section>
    </>
  )
}
