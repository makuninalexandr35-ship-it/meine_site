export const site = {
  siteName: 'Александр Макунин',
  siteUrl: 'https://aleksandrmakunin.ru',
  ownerName: 'Александр Макунин',
  defaultTitle: 'Автоматизация бизнеса, CRM и ERP — Александр Макунин',
  telegramUrl: 'https://t.me/Makunin68',
  projectRequestUrl: '/#contact',
  email: 'makuninalexandr35@gmail.com',
  defaultDescription:
    'Разрабатываю CRM, модули для ERP и AI-помощников. Показываю на примерах, как связать заявки, сметы, склад и отчёты с помощью n8n, API и PostgreSQL.',
  navigation: [
    { label: 'Проекты', href: '/#works', id: 'works' },
    { label: 'Услуги', href: '/#services', id: 'services' },
    { label: 'Обо мне', href: '/#about', id: 'about' },
    { label: 'Контакты', href: '/#contact', id: 'contact' },
  ],
} as const;
export const isConfiguredContact = (value: string) => !value.endsWith('_HERE');
