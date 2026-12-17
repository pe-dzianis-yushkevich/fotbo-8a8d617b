import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn.js'
import Tag from '../../components/ui/Tag.jsx'

// A finished website. The whole card is one link — no nested dead elements.
export default function ProjectCard({ project, featured = false, index }) {
  if (featured) {
    return (
      <Link
        to={`/portfolio/${project.slug}`}
        className="group grid border border-line bg-paper transition-colors duration-200 hover:border-ink lg:grid-cols-12"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-surface lg:col-span-7 lg:aspect-auto lg:min-h-[360px]">
          <img
            src={project.coverImage}
            alt={project.title}
            width={940}
            height={588}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
          <span className="absolute left-0 top-0 bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-paper">
            Главный проект
          </span>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5 lg:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Tag>{project.niche}</Tag>
              <Tag tone="outline">{project.year}</Tag>
            </div>
            <h3 className="mt-4 font-display text-[24px] font-bold leading-[1.12] text-ink sm:text-[30px]">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-graphite">{project.client}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-graphite">{project.result}</p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
            <span className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
              {project.url}
            </span>
            <span className="inline-flex items-center gap-2 text-[13px] font-bold text-ink transition-colors group-hover:text-primary">
              Смотреть проект
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="group flex h-full flex-col border border-line bg-paper transition-colors duration-200 hover:border-ink"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <img
          src={project.coverImage}
          alt={project.title}
          width={940}
          height={705}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        <span className="absolute right-0 top-0 bg-ink px-2.5 py-1.5 font-display text-[11px] font-extrabold tabular-nums text-paper">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Tag>{project.niche}</Tag>
          <Tag tone="outline">{project.year}</Tag>
        </div>
        <h3 className="mt-3 font-display text-[19px] font-bold leading-[1.18] text-ink sm:text-[21px]">
          {project.title}
        </h3>
        <p className="mt-1.5 text-[13px] text-graphite">{project.client}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.1em] text-primary">
            {project.url}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              'text-[15px] font-bold text-ink transition-transform duration-200',
              'group-hover:translate-x-1 group-hover:text-primary',
            )}
          >
            →
          </span>
        </div>
      </div>
    </Link>
  )
}
