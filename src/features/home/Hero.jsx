import Container from '../../components/ui/Container.jsx'
import Button from '../../components/ui/Button.jsx'
import Reveal from '../../components/ui/Reveal.jsx'
import LeadForm from '../../components/forms/LeadForm.jsx'
import { cn } from '../../lib/cn.js'

// First screen: asymmetric editorial split — statement on the left in seven
// columns, violet slab with two photos and a hanging metric bar on the right.
// Images come from the design-system "Images" section (find_image slots
// `hero` and `hero-phone`).
const HERO_PHOTO = {
  src: 'https://images.pexels.com/photos/8154349/pexels-photo-8154349.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  width: 940,
  height: 650,
  avgColor: '#887972',
  alt: 'Команда M24Media разбирает рекламные кампании клиента за ноутбуками',
}

const PHONE_PHOTO = {
  src: 'https://images.pexels.com/photos/15226552/pexels-photo-15226552.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  width: 940,
  height: 650,
  avgColor: '#8C8A8F',
  alt: 'Профиль Instagram на экране телефона — реклама, которую видит аудитория',
}

const trustItems = [
  {
    title: 'Работаем по договору',
    note: 'Счёт, акт и закрывающие документы — бухгалтерия принимает без вопросов',
  },
  {
    title: 'Отчёт каждую неделю',
    note: 'Расход, заявки и цена заявки. Без «всё хорошо» вместо цифр',
  },
  {
    title: 'Работаем онлайн',
    note: 'По всей Беларуси: созвоны, переписка и договор без поездок в офис',
  },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <Container>
        <div className="grid gap-12 pb-10 pt-9 lg:grid-cols-12 lg:gap-8 lg:pb-14 lg:pt-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-2 border border-ink/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
                  <span aria-hidden="true" className="block h-1.5 w-1.5 bg-primary" />
                  Агентство · Беларусь
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-graphite">
                  Онлайн · с 2021 года
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-[34px] font-extrabold leading-[0.95] tracking-[-0.035em] text-ink sm:text-[46px] lg:text-[62px] lg:leading-[0.92]">
                <span className="block">Реклама,</span>
                <span className="block">которая приводит</span>
                <span className="block">
                  <span className="inline-block bg-primary px-2 pb-[0.12em] text-paper">заявки</span>
                  <span className="text-primary">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-graphite sm:text-lg">
                Настраиваем таргет в Instagram и TikTok, контекст в Google Ads и Яндекс Директ и разрабатываем
                сайты под ключ. Работаем онлайн и официально по договору — по всей Беларуси.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="#lead" size="lg" arrow>
                  Оставить заявку
                </Button>
                <Button to="/cases" size="lg" variant="outline">
                  Смотреть кейсы
                </Button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-6 flex items-center gap-2.5 text-[13px] font-semibold text-ink">
                <span aria-hidden="true" className="h-px w-6 bg-primary" />
                Оставьте имя и телефон в форме — первые заявки обычно на 7–14 день
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={140}>
              <div className="relative bg-primary p-3.5 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-paper/75">
                  <span>Команда M24Media · Онлайн</span>
                  <span className="text-paper">2025</span>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <img
                    src={HERO_PHOTO.src}
                    alt={HERO_PHOTO.alt}
                    width={HERO_PHOTO.width}
                    height={HERO_PHOTO.height}
                    style={{ backgroundColor: HERO_PHOTO.avgColor }}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-ink px-3.5 py-2.5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl font-extrabold leading-none text-paper">×2,4</span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-paper/60">
                        рост заявок
                      </span>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-lilac">
                      в среднем за 3 месяца
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-[68px_1fr] items-stretch gap-3 sm:grid-cols-[86px_1fr]">
                  <div className="aspect-square overflow-hidden bg-surface">
                    <img
                      src={PHONE_PHOTO.src}
                      alt={PHONE_PHOTO.alt}
                      width={PHONE_PHOTO.width}
                      height={PHONE_PHOTO.height}
                      loading="lazy"
                      style={{ backgroundColor: PHONE_PHOTO.avgColor }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="self-center text-[12.5px] leading-snug text-paper sm:text-[13px]">
                    Таргет, контекст и сайт делает одна команда — поэтому заявки из рекламы не теряются
                    на посадочной странице.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="pb-10 lg:hidden">
          <LeadForm
            title="Оставьте заявку"
            description="Оставьте имя и номер телефона — свяжемся онлайн и подскажем, с чего лучше начать."
            submitLabel="Получить консультацию"
            source="Главная — первый экран (мобильная)"
          />
        </div>

        <div className="border-t border-line">
          <div className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {trustItems.map((item, index) => (
              <div key={item.title} className={cn('flex gap-3 py-5 sm:px-6', index === 0 && 'sm:pl-0')}>
                <span aria-hidden="true" className="mt-1.5 block h-2 w-2 shrink-0 bg-primary" />
                <div>
                  <p className="text-sm font-bold text-ink">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-snug text-graphite">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
