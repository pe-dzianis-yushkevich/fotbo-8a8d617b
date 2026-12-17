import { useEffect, useMemo, useState } from 'react'
import { list } from '../../services/api.js'
import { niches as knownNiches } from '../../data/site.js'
import PageIntro from '../../components/ui/PageIntro.jsx'
import Section from '../../components/ui/Section.jsx'
import Button from '../../components/ui/Button.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import SectionLabel from '../../components/ui/SectionLabel.jsx'
import NicheFilterTabs from './NicheFilterTabs.jsx'
import ProjectCard from './ProjectCard.jsx'

const ALL = 'all'

function SkeletonCard() {
  return (
    <div className="animate-pulse border border-line bg-paper">
      <div className="aspect-[4/3] bg-surface" />
      <div className="space-y-3 p-6">
        <div className="h-2.5 w-20 bg-surface" />
        <div className="h-5 w-3/4 bg-surface" />
        <div className="h-2.5 w-32 bg-surface" />
      </div>
    </div>
  )
}

export default function PortfolioPage() {
  const [projects, setProjects] = useState([])
  const [status, setStatus] = useState('loading')
  const [niche, setNiche] = useState(ALL)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    setStatus('loading')

    list('projects')
      .then((rows) => {
        if (!alive) return
        setProjects(Array.isArray(rows) ? rows : [])
        setStatus('ready')
      })
      .catch(() => {
        if (alive) setStatus('error')
      })

    return () => {
      alive = false
    }
  }, [attempt])

  const options = useMemo(() => {
    const counts = new Map()
    projects.forEach((project) => counts.set(project.niche, (counts.get(project.niche) || 0) + 1))
    const ordered = [...counts.keys()].sort((a, b) => {
      const ai = knownNiches.indexOf(a)
      const bi = knownNiches.indexOf(b)
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
    })
    return [
      { value: ALL, label: 'Все проекты', count: projects.length },
      ...ordered.map((name) => ({ value: name, label: name, count: counts.get(name) })),
    ]
  }, [projects])

  const shown = useMemo(
    () => (niche === ALL ? projects : projects.filter((project) => project.niche === niche)),
    [projects, niche],
  )

  const showFeatured = niche === ALL && shown.length > 1

  return (
    <>
      <PageIntro
        number="03"
        label="Портфолио"
        title="Сайты, которые мы сделали под ключ"
        lead="Пять проектов: стоматология, мебель, фитнес, косметика и стройка. В каждом — задача клиента, структура, которую мы собрали, и что изменилось после запуска."
        meta={[
          { label: 'Проектов', value: projects.length || '—' },
          { label: 'Срок сдачи', value: 'от 3 недель' },
          { label: 'Стек', value: 'React, Tailwind' },
        ]}
        action={
          <p className="border-l-2 border-primary pl-4 text-sm leading-relaxed text-graphite">
            Сайт, реклама и аналитика — в одном договоре. Не нужно искать трёх подрядчиков.
          </p>
        }
        numeral="03"
      />

      <NicheFilterTabs options={options} active={niche} onChange={setNiche} />

      <Section tone="paper">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <SectionLabel number="01" label={niche === ALL ? 'Все проекты' : `Ниша: ${niche}`} />
          <p className="text-[13px] text-graphite">Открывайте проект, чтобы увидеть задачу, экраны и результат.</p>
        </div>

        {status === 'loading' ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : status === 'error' ? (
          <div className="mt-8 flex flex-col items-start gap-4 border border-dashed border-ink/25 bg-surface p-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[15px] text-ink">Не удалось загрузить проекты. Попробуйте ещё раз.</p>
            <Button variant="outline" onClick={() => setAttempt((value) => value + 1)}>
              Попробовать снова
            </Button>
          </div>
        ) : shown.length === 0 ? (
          <div className="mt-8 flex flex-col items-start gap-5 border border-dashed border-ink/25 bg-surface p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-ink">В этой нише пока нет опубликованных сайтов</h3>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-graphite">
                Часть проектов ещё под NDA или на этапе согласования. Покажем похожие работы и разберём вашу задачу
                отдельно.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => setNiche(ALL)}>
                Все проекты
              </Button>
              <Button to="/contacts" arrow>
                Написать нам
              </Button>
            </div>
          </div>
        ) : (
          <>
            {showFeatured ? (
              <Reveal className="mt-8">
                <ProjectCard project={shown[0]} featured index={0} />
              </Reveal>
            ) : null}

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {(showFeatured ? shown.slice(1) : shown).map((project, index) => (
                <Reveal key={project.id} delay={(index % 3) * 70} className="h-full">
                  <ProjectCard project={project} index={showFeatured ? index + 1 : index} />
                </Reveal>
              ))}
            </div>

            <p className="mt-8 max-w-3xl border-t border-line pt-4 text-[12px] leading-relaxed text-graphite">
              Проекты в портфолио — демонстрационные примеры с реальной структурой описания. Заменяются вашими
              работами по мере публикации.
            </p>
          </>
        )}
      </Section>

      <Section tone="ink" containerClassName="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel number="02" label="Разработка" dark />
          <h2 className="mt-5 font-display text-[28px] font-bold leading-[1.05] sm:text-4xl lg:text-[46px]">
            Сайт, на который не стыдно вести рекламу
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-paper/70">
            Структура под спрос, понятные цены, форма записи и аналитика с первого дня. Срок — от трёх недель,
            правки на этапе дизайна включены.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
          <Button to="/contacts" size="lg" arrow className="w-full justify-between lg:w-auto">
            Рассчитать сайт
          </Button>
          <Button to="/services/websites" variant="ghost" className="w-full justify-between px-0 text-paper hover:text-lilac lg:w-auto">
            Что входит в разработку
          </Button>
        </div>
      </Section>
    </>
  )
}
