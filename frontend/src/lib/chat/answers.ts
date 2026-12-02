import { NeuralNetwork } from "@nlpjs/neural";
import { liveProjects, personalInfo } from "@/data";
import preferences from "@/data/assistant-profile.json";
import { getMessages } from "@/i18n/server";
import type { Locale } from "@/i18n/settings";
import examples from "./examples.json";

export type Topic = keyof typeof examples;
export const topics = Object.keys(examples) as Topic[];

const stopWords = new Set("что какой какая какие как его ее мне руслан руслана руслану русланом руслане может можно есть для про это ли на по the what is are it for does can how much ruslan".split(" "));

function features(text: string) {
  const tokens: Record<string, number> = {};
  const normalized = text.toLowerCase().replaceAll("ё", "е").replaceAll("j.a.r.v.i.s", "jarvis");
  for (const word of normalized.match(/[\p{L}\p{N}]+/gu) ?? []) {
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

function mentionsBot(text: string) {
  return /(?:^|[^\p{L}])(?:чат[- ]?)?бот(?:а|ов|ы|у|ом|ами)?(?!\p{L})|\b(?:chat)?bots?\b/iu.test(text);
}

const priceWords = /сколько\s+(?:будет\s+)?стои|стоимост|цен[ауые]|расценк|от какой суммы|обойд[её]тся|поч[её]м|бюджет|\d\s*(?:₽|руб|тыс)|\b(?:costs?|pricing|prices?|fees?|quote|budget)\b/iu;
const priceFollowUp = /^(?:(?:а|and)\s+)?(?:сколько(?:\s+(?:это\s+)?стоит)?|по деньгам|какая цена|how much(?: exactly| (?:is|for) (?:it|that)| does (?:that|it) cost)?|what would (?:that|it) cost)[\s!?.]*$/iu;

const asksAge = /возраст|годик|сколько(?:\s+\p{L}+){0,4}\s+лет|\b(?:age|how old|years old)\b/iu;
// "How old is his website?" has a different subject from "how old is he?".
const personalAgeWords = new Set((
  "а и ну в у к на же то уже сейчас вообще сколько лет годиков годочков возраст возраста возрасте какой какого каком " +
  "подскажи скажи сказать можешь интересно пожалуйста исполнилось ему тебе вам вас тебя него его твой ваш он руслан руслана руслану разработчик разработчика разработчику " +
  "and so please could can tell me what s is the age of his your he him ruslan developer how old are you years now currently"
).split(" "));
const careerLength = /опыт|в (?:разработк|айти|IT|профессии)|программи(?:ру|ст)|пишет|пишешь|работа(?:ет|ешь|л)|\b(?:experience|worked|working|coding|developing|programming|as a developer)\b/iu;
const termWords = /услови|\b(?:terms|conditions|requirements)\b/iu;
const contractWords = /заказ|фриланс|проект|freelanc|project|contract/iu;

function topicInContext(part: string, earlier?: string): Topic {
  const phrase = part.toLowerCase().replace(/[?!.]+$/u, "").replace(/\s+/gu, " ").trim();
  const duration = /сколько.*лет|как давно|\bhow (?:many years|long)\b/iu.test(phrase);
  if (/стаж(?:а|ем|е)?(?!\p{L})/iu.test(phrase) || (duration && careerLength.test(phrase))) return "experience";
  if (asksAge.test(phrase)) {
    const words = phrase.match(/\p{L}+/gu) ?? [];
    return words.every(word => personalAgeWords.has(word)) ? "age" : "unknown";
  }
  if (termWords.test(phrase)) {
    if (contractWords.test(phrase)) return "rates";
    if (/работ|найм|ваканс|(?:work|job|employment|offer)/iu.test(phrase)) return "terms";
    if (earlier && contractWords.test(earlier)) return "rates";
  }
  if (/зарплат|оклад|вилк|(?<!\p{L})з[ /]?п(?!\p{L})|\b(?:salary|salaries|take.home pay)\b/iu.test(phrase)) {
    return contractWords.test(phrase) && !/зарплат|\bsalary\b/iu.test(phrase) ? "rates" : "salary";
  }
  if (earlier && priceFollowUp.test(part)) {
    if (mentionsBot(earlier)) return "botRate";
    const subject = classify(earlier);
    if (["freelance", "rates", "projects", "availability"].includes(subject)) return "rates";
    if (subject === "salary" || subject === "work" || subject === "terms") return "salary";
    if (subject === "age" || subject === "experience") return subject;
  }

  const topic = classify(part);
  if (mentionsBot(part)) {
    if (priceWords.test(part)) return "botRate";
    if (earlier && priceWords.test(earlier) && /^(?:а |как насч[её]т |what about |and )/iu.test(part)) return "botRate";
    if (["unknown", "botRate", "experience"].includes(topic)) return "freelance";
  }
  if (priceWords.test(part) && ["freelance", "botRate", "unknown"].includes(topic)) return "rates";
  return topic;
}

export function localTopics(question: string, previous: string[]): Topic[] {
  const earlier = previous.at(-1);
  const parts = question.split(/[,;?]|\s+(?:и|and|а также)\s+/iu).map(part => part.trim()).filter(Boolean);
  const matches = [...new Set(parts.map(part => topicInContext(part, earlier)))].filter(topic => topic !== "unknown");
  const substantive = matches.filter(topic => topic !== "identity" && topic !== "thanks" && topic !== "smallTalk");
  if (substantive.length) return substantive.slice(0, 2);
  return matches.length ? matches.slice(0, 1) : [topicInContext(question, earlier)];
}

export function portfolioFacts(locale: Locale) {
  const { chat, projects } = getMessages(locale);
  return {
    ...preferences[locale],
    terms: preferences[locale].salary,
    experience: chat.experience, stack: chat.stack, contact: chat.contact,
    achievements: chat.achievements, identity: chat.identity, thanks: chat.thanks, smallTalk: chat.smallTalk,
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
    if (topic === "identity" || topic === "thanks" || topic === "age" || topic === "smallTalk") return [];
    if (topic === "projects" || topic === "contact") return [links[topic]];
    if (topic === "experience" || topic === "achievements" || topic === "stack") return [links.experience];
    return [links.human];
  };
  return {
    answer: [...new Set(selection.map(topic => facts[topic]))].join("\n\n"),
    links: [...new Set(selection.flatMap(linksForTopic))],
  };
}
