export const personalInfo = {
  name: "Руслан",
  role: "Backend-разработчик",
  bio: "Проектирую API на Node.js и NestJS, связываю сервисы и базы данных. Беру на себя разработку от первой схемы до запуска.",
  email: "ruslan.tomchuk.g@gmail.com",
  portrait: "/images/portrait.webp",
  github: "https://github.com/R1ikKky",
  telegram: "https://t.me/Nester2553",
  vk: "https://vk.com/russtik01",
  discord: "ricksunchesa_60192",
  discordUrl: "https://discord.com/users/1292186825229729955",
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
