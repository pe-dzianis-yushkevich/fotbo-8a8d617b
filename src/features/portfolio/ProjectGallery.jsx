import { useEffect, useState } from 'react'
import { cn } from '../../lib/cn.js'

// Screenshot grid with a real lightbox: click a screen, step through the rest
// with the arrow keys or the buttons, close with Escape or a click on the frame.
export default function ProjectGallery({ screenshots = [], title }) {
  const [openIndex, setOpenIndex] = useState(null)
  const isOpen = openIndex !== null

  useEffect(() => {
    if (!isOpen) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') setOpenIndex(null)
      if (event.key === 'ArrowRight') setOpenIndex((i) => (i + 1) % screenshots.length)
      if (event.key === 'ArrowLeft') setOpenIndex((i) => (i - 1 + screenshots.length) % screenshots.length)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, screenshots.length])

  if (!screenshots.length) return null

  const step = (delta) => setOpenIndex((i) => (i + delta + screenshots.length) % screenshots.length)

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {screenshots.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`Открыть экран ${index + 1} проекта ${title}`}
            className={cn(
              'group relative overflow-hidden border border-line bg-surface transition-colors duration-200 hover:border-ink',
              index === 0 ? 'sm:col-span-2' : '',
            )}
          >
            <div className={cn('overflow-hidden', index === 0 ? 'aspect-[16/9]' : 'aspect-[16/10]')}>
              <img
                src={src}
                alt={`Экран ${index + 1} — ${title}`}
                width={940}
                height={index === 0 ? 529 : 588}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
              />
            </div>
            <span className="absolute bottom-0 right-0 flex items-center gap-1.5 bg-ink/90 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-paper transition-colors group-hover:bg-primary">
              <span aria-hidden="true">⤢</span> Развернуть
            </span>
          </button>
        ))}
      </div>

      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Просмотр экранов проекта ${title}`}
          onClick={() => setOpenIndex(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Закрыть просмотр"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-paper/30 text-lg text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink sm:right-8 sm:top-8"
          >
            ✕
          </button>

          <figure onClick={(event) => event.stopPropagation()} className="flex max-h-full w-full max-w-6xl flex-col">
            <img
              src={screenshots[openIndex]}
              alt={`Экран ${openIndex + 1} — ${title}`}
              className="mx-auto max-h-[78vh] w-auto max-w-full object-contain"
            />
            <figcaption className="mt-4 flex items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-[0.18em] text-paper/70">
              {screenshots.length > 1 ? (
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Предыдущий экран"
                  className="flex h-9 w-9 items-center justify-center border border-paper/25 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                >
                  ←
                </button>
              ) : null}
              <span className="tabular-nums">
                {openIndex + 1} / {screenshots.length}
              </span>
              {screenshots.length > 1 ? (
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Следующий экран"
                  className="flex h-9 w-9 items-center justify-center border border-paper/25 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                >
                  →
                </button>
              ) : null}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  )
}
