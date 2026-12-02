export const personalInfo = {
  name: "Руслан",
  role: "Backend-разработчик",
  bio: "Проектирую API на Node.js и NestJS, связываю сервисы и базы данных. Беру на себя разработку от первой схемы до запуска.",
  email: "ruslan.tomchuk.g@gmail.com",
  github: "https://github.com/R1ikKky",
  telegram: "https://t.me/Nester2553",
  vk: "https://vk.com/russtik01",
  discord: "ricksunchesa_60192",
  discordUrl: "https://discord.com/users/1292186825229729955",
};

export const workHistory = [
  {
    company: "Эквио (e.Queo)",
    mark: "eQ",
    period: "Октябрь 2023 — август 2026",
    role: "Middle Node.js Backend Developer",
    details: [
      "Развивал сервисы учебных треков, учёта прогресса и уведомлений на платформе корпоративного обучения.",
      "Подключал 1С, SAP HR и Active Directory для синхронизации кадровых данных. Проектировал схемы БД и оптимизировал запросы.",
      "Проводил ревью кода и помогал новым разработчикам освоиться в команде.",
    ],
    stack: ["NestJS", "PostgreSQL", "RabbitMQ", "MongoDB"],
  },
  {
    company: "Data Heroes",
    mark: "DH",
    period: "Август 2021 — октябрь 2023",
    role: "Backend-разработчик · Node.js",
    details: [
      "Разрабатывал сервисы сегментации и персональных рассылок для салонов красоты.",
      "Объединил YCLIENTS, amoCRM и 1С через общий интерфейс. Новые CRM подключались без изменений в модулях рассылок и аналитики.",
      "Вынес сборку больших Excel-отчётов в фоновую очередь. Клиент мог закрыть кабинет и получить ссылку на готовый файл по почте.",
    ],
    stack: ["NestJS", "Kafka", "PostgreSQL", "Redis"],
  },
];

export const achievements = [
  {
    id: "learning",
    company: "Эквио",
    title: "Ассистент по учебным материалам",
    result: "Разработал RAG-поиск по базе знаний. Сотрудник задаёт вопрос своими словами и получает ответ со ссылками на исходные уроки.",
  },
  {
    id: "tenancy",
    company: "Эквио",
    title: "Изоляция данных для 500+ компаний",
    result: "Разделил данные клиентов по схемам PostgreSQL и автоматизировал подключение. Схема для нового клиента создавалась за минуты.",
  },
  {
    id: "delivery",
    company: "Data Heroes",
    title: "WhatsApp-рассылки без дублей",
    result: "Построил очередь отправки на Kafka с учётом лимитов провайдера. После сбоя рассылка продолжалась, а клиент получал сообщение один раз.",
  },
  {
    id: "search",
    company: "Data Heroes",
    title: "Поиск клиентов за миллисекунды",
    result: "Настроил поиск в PostgreSQL по части телефона, email или имени с опечаткой. Запросы, которые раньше занимали секунды, стали укладываться в несколько миллисекунд.",
  },
] as const;

export type LiveProject = {
  id: string;
  name: string;
  description: string;
  domain: string;
  url: string;
  image: string;
};

export const liveProjects: LiveProject[] = [
  {
    id: "eazy-trading",
    name: "EazyTrading",
    domain: "eazy-trading.ru",
    url: "https://eazy-trading.ru/",
    image: "/images/eazy-trading.webp",
    description:
      "Симулятор торговых сессий для фьючерсов и крипторынка. Реплей по свечам, синхронизация графиков и журнал сделок.",
  },
  {
    id: "lace-beat",
    name: "Lace Beat",
    domain: "lacebeat.ru",
    url: "https://lacebeat.ru/",
    image: "/images/lace-beat.webp",
    description:
      "Интернет-магазин кроссовок с каталогом, подборками моделей и ценами по размерам.",
  },
];
