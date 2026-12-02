# Портфолио Руслана

Сайт-визитка backend-разработчика на Next.js. На главной собраны опыт работы, достижения, проекты в работе и способы связи. На странице `/contact` можно подготовить черновик письма для своего почтового приложения.

## Деплой в Dokploy

Создайте сервис **Docker Compose** с источником `R1ikKky/my-portfolio`, веткой `main` и значением **Compose Path** `./compose.yaml`. Этот файл собирает standalone-образ Next.js с публичным адресом `https://ruslan-portfolio.ru`. Next.js слушает порт `3300` внутри контейнера. Маршрут и сертификат настраиваются в Dokploy через **Domains**.

В DNS домена запись `A @` должна указывать на публичный IPv4 сервера с Dokploy. Порты TCP `80` и `443` должны быть доступны на сервере для Traefik и выдачи сертификата.

| Поле в Domains | Значение |
| --- | --- |
| Service Name | `frontend` |
| Host | `ruslan-portfolio.ru` |
| Path | `/` |
| Internal Path | `/` |
| Strip Path | Выкл. |
| Container Port | `3300` |
| Custom Entrypoint | Выкл. |
| HTTPS | Вкл. |
| Certificate Provider | Let's Encrypt |
| Middlewares | Оставьте пустым |

После сохранения домена нажмите **Deploy** или **Redeploy**. Проверьте [главную](https://ruslan-portfolio.ru/), [проекты](https://ruslan-portfolio.ru/projects), [контакты](https://ruslan-portfolio.ru/contact) и [sitemap](https://ruslan-portfolio.ru/sitemap.xml). Публичные URL в canonical, sitemap и robots формируются во время сборки. Если адрес изменится, задайте новый `SITE_URL` в Environment у сервиса и пересоберите образ.

## Локальный запуск через Docker

Запустите из корня репозитория.

```sh
docker compose up -d --build --wait
```

По умолчанию сайт доступен на [localhost:3000](http://localhost:3000). Compose подхватывает `compose.override.yaml`, публикует порт на локальном интерфейсе и проверяет, что главная страница отвечает.

Настройки можно задать в `.env` в корне:

| Переменная | Назначение | По умолчанию |
| --- | --- | --- |
| `SITE_URL` | Публичный HTTPS-адрес сайта без пути. Используется при сборке для canonical и sitemap. | Пусто |
| `PORTFOLIO_HOST` | Адрес, на котором Docker публикует порт. | `127.0.0.1` |
| `PORTFOLIO_PORT` | Порт сайта на хосте. | `3000` |

## Разработка

Используйте Node.js 24. Из папки `frontend`:

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Контакты, периоды работы, стек и ссылки на проекты находятся в `frontend/src/data/index.ts`. Тексты интерфейса и портфолио хранятся в словарях `frontend/src/i18n/ru.json` и `frontend/src/i18n/en.json`. Превью сайтов лежат в `frontend/public/images`, а ссылки в карточках открывают текущие версии проектов. Шрифты собираются вместе с приложением.

Чтобы обновить портрет, замените `frontend/public/images/portrait.webp` и пересоберите сайт.

## J.A.R.V.I.S.

Чат получает текст по мере готовности через `POST /api/chat` с заголовком `Accept: text/event-stream`. Событие `text` добавляет фрагмент, а `done` содержит итоговый ответ и ссылки. При запросе `application/json` тот же маршрут возвращает готовый ответ целиком.

Каждый вопрос передаётся в Gemma через Cloudflare Workers AI. Модель получает опубликованные факты, текущую реплику и до четырёх последних пар «вопрос — ответ». История нужна для уточнений и ссылок на предыдущие ответы. Переписка хранится в памяти открытой страницы и очищается при перезагрузке или при нажатии «начать заново». Язык ответа следует за языком посетителя.

Возраст, условия найма и фриланса редактируются в `frontend/src/data/assistant-profile.json`. Даты работы, должности, проекты и контакты берутся из данных сайта. Подробные достижения по компаниям и примеры из практики хранятся в `frontend/src/lib/chat/career.json`. Сервер передаёт этот профиль модели при каждом вопросе. После изменений пересоберите приложение.

В Dokploy задайте `CF_AI_ACCOUNT_ID` и `CF_AI_TOKEN` в **Environment** сервиса Compose и запустите **Redeploy**. Для локального Docker эти переменные можно задать в `.env` в корне проекта. По умолчанию используется `@cf/google/gemma-4-26b-a4b-it`; модель можно указать в `CF_AI_MODEL`. Если модель недоступна, чат предлагает повторить запрос. Проверки диалога запускаются из `frontend` командой `node --test tests/chat-language.test.mjs` при работающем сервере с настроенной моделью. [Получение ключа и ID аккаунта](https://developers.cloudflare.com/workers-ai/get-started/rest-api/)
