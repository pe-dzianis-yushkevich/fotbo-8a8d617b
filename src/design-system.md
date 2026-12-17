# M24Media — дизайн-система

## Brand

**M24Media** — маркетинговое агентство в Беларуси: таргетированная реклама в Instagram и TikTok, контекстная реклама в Google Ads и Яндекс Директ, разработка сайтов под ключ. Работаем по всей стране, официально по договору.

**Одной строкой:** реклама, которая приводит заявки, и сайты, на которых эти заявки не теряются.

**Эмоциональный тон:** точный, инженерный, без «креативной воды». Не «мы творческая команда», а «мы считаем деньги клиента». Решительность и прозрачность: сроки, бюджеты, отчёты, договор.

**Архетип:** editorial — швейцарская сетка с жёсткой чёрно-фиолетовой «типографской краской». Никаких градиентов, глассморфизма и центрированных героев с одним блобом. Фиолетовый используется как плоская плита, волосяная линейка и маркер текста, а не как градиент.

**Главный визуальный мотив:** 12-колоночная сетка с волосяными линиями, нумерованные подписи секций (`01 — УСЛУГИ`), огромные контурные цифры, уходящие за левый край, фиолетовые плиты, обрезанные белым, и бегущая строка ниш (`E-COMMERCE · BEAUTY · MEDICINE · HORECA …`) между секциями. Форма заявки оформлена как «отрывной талон» с пунктирными линиями.

---

## Color Palette

Все значения — токены в `src/index.css` (`@theme`), в JSX используются только утилиты (`bg-primary`, `text-ink`, …). Никаких хексов в разметке.

| Токен | HEX | Роль |
|---|---|---|
| `--color-paper` | `#FFFFFF` | основной фон страницы, текст на тёмном |
| `--color-surface` | `#F5F4F7` | холодный off-white: карточки, полосы таблиц, поля форм |
| `--color-ink` | `#0B0A0F` | основной текст, тёмные секции, обводки |
| `--color-graphite` | `#6B6775` | вторичный текст, подписи, мета-данные |
| `--color-primary` | `#6A2BF0` | электрик-виолет: плиты, кнопки, линейки, акценты |
| `--color-primary-deep` | `#4A17B8` | hover/active фиолетового, вдавленные состояния |
| `--color-lilac` | `#EFE9FE` | заливка секций, подсветка строк, теги |
| `--color-line` | `#DDDAE4` | волосяные линии сетки и разделители 1px |

Правила использования:
- Фиолетовый — плоский. Градиенты запрещены полностью (в том числе «фиолетовое свечение» в hero).
- Крупные фиолетовые плиты используются не чаще 2 раз на страницу: hero-акцент, CTA-секция.
- Текст на фиолетовом и на чёрном — только `text-paper`.
- Контраст проверяется: `#6A2BF0` на белом — только для крупного текста (≥24px) и UI-элементов; мелкий текст на фиолетовом — белый.

---

## Typography

- **Заголовки:** `Unbounded` (700 / 800) — геометричный, чуть брутальный, с полной кириллицей. Google Fonts → токен `--font-display` → утилита `font-display`.
- **Текст и интерфейс:** `Manrope` (400 / 500 / 600 / 700) — спокойный гротеск с отличной кириллицей, хорошо держит таблицы и формы. → `--font-sans` → `font-sans`.
- **Служебные подписи/цифры:** Manrope 600 с широким трекингом, `uppercase`, `text-xs`, `tracking-[0.18em]`.

База: `text-[17px]` / `leading-relaxed` (≈1.7). Body 17–18px.

Шкала (адаптивная, mobile → desktop):
- h1: `text-4xl sm:text-5xl lg:text-7xl` — Unbounded 800, `leading-[0.95]`, `tracking-[-0.02em]`
- h2: `text-3xl sm:text-4xl lg:text-5xl` — Unbounded 700
- h3: `text-2xl lg:text-3xl` — Unbounded 700
- h4: `text-xl` — Manrope 700
- лид-абзац: `text-lg lg:text-xl text-graphite`
- метрика в кейсе: `text-4xl lg:text-5xl font-display`

Никакого курсива и никаких serif — характер задаётся Unbounded.

---

## Spacing & Layout

- Контейнер: `max-w-[1240px] mx-auto px-5 sm:px-8`
- Вертикальный ритм секций: `py-16 lg:py-24`; крупные блоки — `py-24 lg:py-32`
- Сетка: `grid grid-cols-12 gap-x-4 lg:gap-x-6` с волосяными линиями `border-line`
- Радиусы: `rounded-none` для плит и сеточных карточек (редакционный характер), `rounded-xl` только для кнопок и полей ввода, `rounded-2xl` — для фото и модальных карточек
- Толщина границ: 1px (`border`), акцентные линейки — 2px; рамки-«штампы» — 1px с отступом 6px (двойная обводка)
- Тени: почти нет. Допустимо `shadow-[0_18px_50px_-30px_rgba(11,10,15,0.35)]` на hover фото и на приподнятом талоне формы.

---

## Components Inventory

### Каркас
- `src/components/layout/Layout.jsx` — оболочка (уже есть): header + `<main>` + footer
- `src/components/layout/Header.jsx` — sticky, белый фон, нижняя волосяная линия, слева логотип `M24/` + `MEDIA`, по центру nav с утилитой `text-sm font-semibold`, справа телефон и фиолетовая кнопка «Обсудить проект». Мобильное меню — полноэкранная белая панель с крупными пунктами Unbounded
- `src/components/layout/Footer.jsx` — чёрная плита, 4 колонки на волосяных линиях, oversized `M24MEDIA` внизу контурным текстом

### UI-кит (`src/components/ui/`)
- `SectionLabel.jsx` — `01 — УСЛУГИ`: номер фиолетовым, текст uppercase tracking
- `Button.jsx` — варианты `primary` (фиолетовая плита, белый текст), `dark` (чёрная плита), `outline` (1px ink), `ghost`; hover: `bg-primary-deep` / сдвиг стрелки; `active:translate-y-px`
- `ArrowLink.jsx` — текстовая ссылка с `→`, сдвигающимся на hover
- `Tag.jsx` — lilac-пилюля с uppercase-подписью ниши/платформы
- `Reveal.jsx` — обёртка с `IntersectionObserver`, fade-up 0.5s + stagger 0.1s через `delay` prop
- `HairlineGrid.jsx` — декоративная сетка-фон из вертикальных волосяных линий
- `Ticker.jsx` — бегущая строка ниш на фиолетовой плите (CSS keyframes в `index.css`)
- `Stat.jsx` — цифра Unbounded + подпись
- `MarqueeRule.jsx` — горизонтальная линейка с повторяющейся подписью (разделитель секций)

### Формы
- `src/components/forms/LeadForm.jsx` — «отрывной талон»: поверхность `bg-surface`, двойная обводка, пунктирный перфорационный край (`border-dashed`), слева фиолетовая вертикальная полоса с надписью `ЗАЯВКА`. Поля: имя, телефон (обязательные), e-mail, компания, услуга (select из `services`), бюджет (select), сообщение, чекбокс согласия. Клиентская валидация, состояния загрузки/успеха/ошибки, сохранение через `create('leads', …)`
- `src/components/forms/LeadForm.jsx` также поддерживает `compact` (имя, телефон, услуга, согласие) для нижних CTA-секций

### Страницы и секции
- `src/features/home/HomePage.jsx` — `/`
- `src/features/home/Hero.jsx` — асимметричный: слева 7 колонок (заголовок в 3 строки, лид, две кнопки), справа 5 колонок — фиолетовая плита с фото и повешенной на неё чёрной метрикой; под ними proof-strip на волосяных линиях
- `src/features/home/ServicesGrid.jsx` — 5 услуг в редакционной сетке: крупная первая карточка на фиолетовом + 4 узкие, нумерация 01–05
- `src/features/home/StatsRow.jsx` — 4 цифры на чёрной плите
- `src/features/home/FeaturedCases.jsx` — 3 кейса: большой + два малых, метрики крупным Unbounded
- `src/features/home/ProcessSteps.jsx` — 5 шагов как горизонтальная нумерованная лестница с вертикальными линейками
- `src/features/home/ReviewsSlider.jsx` — отзывы, переключение стрелками (state, без библиотек)
- `src/features/home/NicheTicker.jsx` — обёртка Ticker'а
- `src/features/services/ServicesPage.jsx` — `/services` — сгруппированный список услуг (таргет / контекст / сайты), таблица «что входит», пояснение по бюджетам
- `src/features/services/ServiceDetailPage.jsx` — `/services/:slug` — hero услуги, «что вы получаете», процесс, платформы, связанные кейсы, форма
- `src/features/cases/CasesPage.jsx` — `/cases` — фильтр по нишам (state) + сетка кейсов + пустое состояние
- `src/features/cases/CaseCard.jsx` — обложка 4:3, ниша, метрика
- `src/features/cases/CaseDetailPage.jsx` — `/cases/:slug` — задача/решение/результаты/цитата
- `src/features/portfolio/PortfolioPage.jsx` — `/portfolio` — табы ниш + сетка проектов
- `src/features/portfolio/ProjectCard.jsx` — мокап-рамка браузера, домен сверху, hover — подъём
- `src/features/portfolio/ProjectDetailPage.jsx` — `/portfolio/:slug` — задача, галерея скриншотов, результат, следующий проект
- `src/features/about/AboutPage.jsx` — `/about` — манифест, подход, работа по договору (timeline), география и цифры, отзывы
- `src/features/contacts/ContactsPage.jsx` — `/contacts` — реквизиты, мессенджеры, зона работы, FAQ, форма
- `src/features/admin/…` — `/admin` (отдельный блок, вне публичной навигации)

---

## Images

Слоты и полученные URL (только `find_image`, ничего не придумано):

- `hero` (landscape, 940×650) → https://images.pexels.com/photos/8154349/pexels-photo-8154349.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940
  — два специалиста за ноутбуками, разбор рекламных кампаний. `avg_color` `#887972`, 6720×4480. Используется в hero на фиолетовой плите.
- `hero` (альтернатива) → https://images.pexels.com/photos/4990530/pexels-photo-4990530.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940 (`#887756`)
- `hero-phone` (portrait, 940×650) → https://images.pexels.com/photos/15226552/pexels-photo-15226552.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940
  — телефон с профилем Instagram в руке. `avg_color` `#8C8A8F`, 5152×7728. Малый вставной кадр в hero (таргет).
- `about-team` (landscape) → https://images.pexels.com/photos/6224/hands-people-woman-working.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940
  — команда за разбором макетов. `avg_color` `#9F9E9B`. Страница «О нас».

Обложки кейсов и скриншоты проектов добавляются отдельными вызовами `find_image` при наполнении `db.json` (слоты `case:<slug>`, `project:<slug>`, `shot:<slug>-1…`).

---

## Animations

- Появление секций: `Reveal` → `opacity-0 translate-y-6` → `opacity-100 translate-y-0`, `duration-500 ease-out`, stagger 0.1s
- Карточки: hover `-translate-y-1` + усиление тени, обводка `border-ink` вместо `border-line`
- Фото: hover `scale-[1.03]` внутри `overflow-hidden`, 0.5s
- Кнопки: `transition-colors`, hover затемнение до `primary-deep`, стрелка сдвигается на 4px, `active:translate-y-px`
- Ссылки: подчёркивание фиолетовой линией, растущей слева направо (через `bg-[length:0%_1px]` → `bg-[length:100%_1px]`)
- Ticker: линейный `translateX` keyframes, 32s, бесшовный дубль ленты
- Все переходы по умолчанию: 0.2s ease; `prefers-reduced-motion` — отключить transform-анимации

---

## Accessibility

- Контраст ≥ 4.5:1 для основного текста, ≥ 3:1 для крупных заголовков
- Видимый фокус: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`
- Все интерактивные элементы — `<button>` / `<Link>`, клавиатурная навигация полная
- Формы: `<label>` на каждое поле, ошибки текстом рядом с полем, `aria-invalid`, `aria-live` на сообщении об успехе
- Изображения: осмысленный `alt` по содержимому, декоративные — `alt=""`

---

## Качество (проверка перед сдачей)

- У каждой секции свой ритм: белая / surface / фиолетовая плита / чёрная плита — не два одинаковых блока подряд
- Ни одного фиолетового градиента, ни одной emoji-иконки
- Заголовки Unbounded и нумерация секций присутствуют на каждой странице
- Все кнопки и фильтры работают: фильтры ниш реально фильтруют, форма реально сохраняет, меню реально переключает страницы
