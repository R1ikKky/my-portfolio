export const personalInfo = {
  name: "Руслан",
  role: "Backend-разработчик",
  bio: "Делаю API, интеграции и веб-сервисы на Node.js и NestJS. Беру проекты от схемы данных до запуска.",
  email: "ruslan.tomchuk.g@gmail.com",
  portrait: null as string | null,
  github: "https://github.com/R1ikKky",
  telegram: "https://t.me/Nester2553",
  vk: "https://vk.com/russtik01",
  discord: "ricksunchesa_60192",
};

export const techGroups = [
  {
    id: "api",
    title: "Сервисы и API",
    description: "Проектирую REST и gRPC API на NestJS, подключаю внешние сервисы и выстраиваю бизнес-логику.",
    items: ["Node.js", "NestJS", "TypeScript", "JavaScript", "REST", "gRPC"],
  },
  {
    id: "data",
    title: "Данные и очереди",
    description: "Работаю с PostgreSQL и Redis, настраиваю кэширование и обработку событий через очереди.",
    items: ["PostgreSQL", "Redis", "Kafka", "RabbitMQ"],
  },
  {
    id: "delivery",
    title: "Интерфейсы и запуск",
    description: "Собираю веб-интерфейсы на React и Next.js, упаковываю сервисы в Docker и готовлю запуск.",
    items: ["React", "Next.js", "Tailwind CSS", "Docker", "Git"],
  },
] as const;

type Project = {
  id: string;
  name: string;
  description: string;
};

export type LiveProject = Project & {
  domain: string;
  url: string;
  image: string;
};

export type CodeProject = Project & {
  tech: string[];
  github: string;
  inProgress?: boolean;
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

export const codeProjects: CodeProject[] = [
  {
    id: "hp-chat-backend",
    name: "hp-chat-backend",
    description:
      "Бэкенд чата с денежными переводами внутри переписки. Сервис пользователей, JWT-авторизация, очереди, загрузка файлов в S3 и документация API в Swagger.",
    tech: ["NestJS", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "TypeORM"],
    github: "https://github.com/R1ikKky/hp-chat-backend",
  },
  {
    id: "intelligent-ai-search",
    name: "intelligent-ai-search",
    description:
      "Поиск по закупкам с учётом опечаток, синонимов и смысловой близости. Результаты ранжируются с учётом контекста запроса.",
    tech: ["AI", "Search"],
    github: "https://github.com/R1ikKky/intelligent-ai-search",
    inProgress: true,
  },
];
