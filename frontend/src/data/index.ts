export const personalInfo = {
  email: "ruslan.tomchuk.g@gmail.com",
  github: "https://github.com/R1ikKky",
  telegram: "https://t.me/Nester2553",
  vk: "https://vk.com/russtik01",
  discord: "https://discord.com/users/1292186825229729955",
};

export const workHistory = [
  { id: "equeo", mark: "eq", start: "2023-10", end: "2026-08", stack: ["nestjs", "postgres", "rabbitMQ", "mongoDB"] },
  { id: "dataheroes", mark: "DH", start: "2021-08", end: "2023-10", stack: ["nestjs", "kafka", "postgres", "redis"] },
] as const;

export const achievements = [
  { id: "learning", company: "equeo" },
  { id: "tenancy", company: "equeo" },
  { id: "delivery", company: "dataheroes" },
  { id: "search", company: "dataheroes" },
  { id: "reports", company: "dataheroes" },
] as const;

export const liveProjects = [
  { id: "eazy-trading", name: "eazytrading", domain: "eazy-trading.ru", url: "https://eazy-trading.ru/", image: "/images/eazy-trading.webp" },
  { id: "lace-beat", name: "lace beat", domain: "lacebeat.ru", url: "https://lacebeat.ru/", image: "/images/lace-beat.webp" },
] as const;

export type LiveProject = typeof liveProjects[number];
