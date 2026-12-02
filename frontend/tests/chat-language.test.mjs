import assert from "node:assert/strict";
import test from "node:test";

const endpoint = new URL("/api/chat", process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3000");

async function ask(question, locale, previous = []) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, locale, previous }),
  });
  assert.equal(response.status, 200);
  return { language: response.headers.get("content-language"), ...await response.json() };
}

test("a visitor can switch languages while the page and chat history stay in place", async () => {
  const salary = "какая у тебя вилка?";
  const terms = await ask("а какие условия работы хочешь?", "en", [salary]);
  assert.equal(terms.language, "ru");
  assert.match(terms.answer, /удал[её]н/i);
  assert.match(terms.answer, /250\s*000.+на руки/);
  assert.match(terms.links[0].label, /Руслан/);

  const age = await ask("А сколько Руслану лет", "en", ["сколько лет в разработке?"]);
  assert.equal(age.language, "ru");
  assert.equal(age.answer, "Руслану 22 года.");
  assert.deepEqual(age.links, []);

  const english = await ask("How old is he?", "ru", [salary, "А сколько Руслану лет"]);
  assert.equal(english.language, "en");
  assert.equal(english.answer, "Ruslan is 22 years old.");
});

test("age, experience and freelance terms remain distinct", async () => {
  const experience = await ask("а сколько лет у него опыта?", "en", ["сколько ему лет?"]);
  assert.match(experience.answer, /опыт/i);
  assert.doesNotMatch(experience.answer, /22/);
  const terms = await ask("а условия по фрилансу?", "en", ["какая зарплата?"]);
  assert.match(terms.answer, /задачу|бюджет/i);
  assert.doesNotMatch(terms.answer, /250/);
});

test("language-neutral follow-ups use recent visitor language, then page language", async () => {
  assert.equal((await ask("B2?", "ru", ["какая вилка?", "Does he speak English?"])).language, "en");
  assert.equal((await ask("B2?", "en", ["как у него с английским?", "API?"])).language, "ru");
  assert.equal((await ask("B2?", "en")).language, "en");
});
