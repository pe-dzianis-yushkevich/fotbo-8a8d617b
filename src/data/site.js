// Static, non-changing site facts: contacts, navigation, agency stats.
// Everything editable at runtime (services, cases, projects, reviews, leads)
// lives in db.json and is read through src/services/api.js.

export const site = {
  name: 'M24Media',
  url: 'https://m24media.fbo.site',
  domain: 'm24media.fbo.site',
  legalName: 'ООО "ЭНДЭМ"',
  unp: '391986923',
  region: 'Вся Беларусь (онлайн)',
  workFormat: 'Работаем онлайн по всей Беларуси, официально по договору',
  responseTime: 'Отвечаем в день обращения, заявки читаем ежедневно',
  phone: '+375445565666',
  phoneHref: 'tel:+375445565666',
  email: 'info@m24media.by',
  telegram: { label: 'Telegram: @by_marketing', href: 'https://t.me/by_marketing' },
  viber: { label: 'Viber: +375445565666', href: 'viber://chat?number=%2B375445565666' },
  tagline: 'Реклама, которая приводит заявки, и сайты, на которых эти заявки не теряются',
}

// Primary navigation. Order matters — it is also the footer column order.
export const navLinks = [
  { to: '/services', label: 'Услуги' },
  { to: '/cases', label: 'Кейсы' },
  { to: '/portfolio', label: 'Портфолио' },
  { to: '/about', label: 'О нас' },
  { to: '/contacts', label: 'Контакты' },
]

// Mirrors the seeded services in db.json — used by the footer and cards
// before the API answers.
export const servicesNav = [
  { slug: 'instagram-ads', title: 'Реклама в Instagram' },
  { slug: 'tiktok-ads', title: 'Реклама в TikTok' },
  { slug: 'google-ads', title: 'Google Ads' },
  { slug: 'yandex-direct', title: 'Яндекс Директ' },
  { slug: 'websites', title: 'Разработка сайтов под ключ' },
]

export const niches = [
  'E-commerce',
  'Медицина',
  'Красота',
  'HoReCa',
  'Образование',
  'Авто',
  'Спорт',
  'Строительство',
]

export const agencyStats = [
  { value: '5 лет', label: 'на рынке Беларуси' },
  { value: '120+', label: 'запущенных кампаний' },
  { value: '28', label: 'сайтов под ключ' },
  { value: '×2,4', label: 'средний рост заявок' },
]
