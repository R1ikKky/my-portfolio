import { NeuralNetwork } from "@nlpjs/neural";
import { achievements, liveProjects, personalInfo } from "@/data";
import preferences from "@/data/assistant-profile.json";
import { getMessages } from "@/i18n/server";
import type { Locale } from "@/i18n/settings";
import examples from "./examples.json";

export type Topic = keyof typeof examples;
export const topics = Object.keys(examples) as Topic[];

const stopWords = new Set("что какой какая какие как он ты его ее мне руслан руслана может можно есть для про это ли на по the what is are he his it for does can you how much ruslan".split(" "));

function features(text: string) {
  const tokens: Record<string, number> = {};
  for (const word of text.toLowerCase().replaceAll("ё", "е").match(/[\p{L}\p{N}]+/gu) ?? []) {
    if (word.length < 2 || stopWords.has(word)) continue;
    tokens["word_" + word] = 1;
    if (word.length >= 4) tokens["stem_" + word.slice(0, 4)] = 1;
  }
  return tokens;
}

let classifier: NeuralNetwork | undefined;
function classify(question: string): Topic {
  if (!classifier) {
    classifier = new NeuralNetwork({ iterations: 140 });
    classifier.train(topics.flatMap(topic => examples[topic].map(text => ({
      input: features(text), output: { [topic]: 1 },
    }))));
  }
  const scores = classifier.run(features(question));
  const ranked = topics.toSorted((a, b) => scores[b] - scores[a]);
  const top = ranked[0];
  return scores[top] > 0.26 && scores[top] - scores[ranked[1]] > 0.05 ? top : "unknown";
}

export function localTopics(question: string, previous: string[]): Topic[] {
  const earlier = previous.at(-1);
  if (earlier && /^(а |and )?(сколько|по деньгам|how much|how much exactly)[\s?!.]*$/i.test(question)) {
    const subject = classify(earlier);
    if (["freelance", "rates", "projects"].includes(subject)) return ["rates"];
    if (["salary", "work"].includes(subject)) return ["salary"];
  }
  const parts = question.split(/[,;?]|\s+(?:и|and|а также)\s+/iu).map(part => part.trim()).filter(Boolean);
  const matches = [...new Set(parts.map(classify))].filter(topic => topic !== "unknown");
  return matches.length ? matches.slice(0, 2) : [classify(question)];
}

export function portfolioFacts(locale: Locale) {
  const { chat, experience, projects } = getMessages(locale);
  const cases = achievements.slice(0, 2).map(item => experience.cases[item.id].result);
  return {
    ...preferences[locale],
    experience: chat.experience, stack: chat.stack, contact: chat.contact,
    achievements: cases.join("\n\n"),
    projects: liveProjects.map(p => p.name + " — " + projects.descriptions[p.id]).join("\n\n"),
    unknown: chat.unknown,
  } satisfies Record<Topic, string>;
}

export function makeReply(locale: Locale, selection: Topic[]) {
  const facts = portfolioFacts(locale);
  const copy = getMessages(locale).chat;
  const links = {
    human: { href: personalInfo.telegram, label: copy.human },
    projects: { href: "/projects", label: copy.projectsLink },
    contact: { href: "/contact", label: copy.contactsLink },
    experience: { href: "/#experience", label: copy.experienceLink },
  };
  const linksForTopic = (topic: Topic) => {
    if (topic === "projects" || topic === "contact") return links[topic];
    if (topic === "experience" || topic === "achievements" || topic === "stack") return links.experience;
    return links.human;
  };
  return {
    answer: selection.map(topic => facts[topic]).join("\n\n"),
    links: [...new Set(selection.map(linksForTopic))],
  };
}
