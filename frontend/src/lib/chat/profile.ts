import { liveProjects, personalInfo, workHistory } from "@/data";
import preferences from "@/data/assistant-profile.json";
import { getMessages } from "@/i18n/server";
import { isLocale } from "@/i18n/settings";
import career from "./career.json";

export function publicProfile(language: string) {
  const { hero, experience, projects } = getMessages(isLocale(language) ? language : "en");
  return {
    ...preferences,
    role: hero.role,
    bio: hero.bio,
    work: workHistory.map(({ id, start, end, stack }) => ({
      company: experience.jobs[id].company, role: experience.jobs[id].role,
      start, end, stack, ...career.employers[id],
    })),
    workingPractices: career.workingPractices,
    projects: liveProjects.map(({ id, name, url }) => ({
      name, url, status: projects.status, description: projects.descriptions[id],
    })),
    projectUpdates: projects.daily,
    contacts: personalInfo,
  };
}

// Only offer clickable destinations that are published in the portfolio.
const references = [
  ...liveProjects.map(({ name, domain, url }) => ({ label: name, href: url, mentions: [name, domain] })),
  { label: personalInfo.email, href: "mailto:" + personalInfo.email, mentions: [personalInfo.email] },
  ...Object.entries(personalInfo).filter(([channel]) => channel !== "email").map(([channel, href]) => {
    const url = new URL(href);
    const mentions = [url.host + url.pathname];
    if (channel === "telegram") mentions.push("@" + url.pathname.slice(1));
    return { label: channel === "vk" ? "VK" : channel, href, mentions };
  }),
];

export function linksIn(answer: string) {
  const text = answer.toLowerCase();
  return references.filter(({ mentions }) => mentions.some(value => text.includes(value.toLowerCase())))
    .map(({ href, label }) => ({ href, label }));
}
