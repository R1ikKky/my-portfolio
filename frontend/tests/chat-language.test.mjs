import assert from "node:assert/strict";
import test from "node:test";

const endpoint = new URL("/api/chat", process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3000");

async function ask(question, locale, context = {}) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, locale, ...context }),
  });
  assert.equal(response.status, 200);
  return { language: response.headers.get("content-language"), ...await response.json() };
}

test("colloquial age questions and a language switch within the same conversation", async () => {
  const question = "а сколько ему там лет";
  const { language, answer } = await ask(question, "en");
  assert.equal(language, "ru");
  assert.match(answer, /22|двадцать два/i);
  assert.match(answer, /[а-яё]/i);

  const english = await ask("And how would you say that in English?", "ru", { history: [{ question, answer }] });
  assert.equal(english.language, "en");
  assert.match(english.answer, /22|twenty.two/i);
  assert.match(english.answer, /years|Ruslan|he is/i);
});

test("a visitor can refer to an example introduced by the assistant", async () => {
  const history = [{
    question: "дай два примера инженерных задач Руслана",
    answer: "первый — поиск по учебным материалам. второй — выгрузка большого XLSX-отчёта в фоне.",
  }];
  const reply = await ask("а во втором куда в итоге попадал файл и как его получал клиент?", "en", { history });
  assert.match(reply.answer, /S3/i);
  assert.match(reply.answer, /почт|email|письм/i);
});

test("legacy question-only history still works for a language-neutral follow-up", async () => {
  const result = await ask("B2?", "ru", { previous: ["Does he speak English?"] });
  assert.equal(result.language, "en");
  assert.match(result.answer, /B2\s*\+/i);
});
