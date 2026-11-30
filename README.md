# Портфолио Руслана

Сайт-визитка backend-разработчика на Next.js. На главной собраны проекты в работе, стек и способы связи. Страница `/projects` также показывает открытые репозитории.

## Запуск через Docker

Из корня репозитория:

```sh
docker compose up -d --build --wait
```

По умолчанию сайт доступен на [localhost:3000](http://localhost:3000). Compose собирает standalone-образ Next.js и проверяет, что главная страница отвечает. Для публичного запуска с HTTPS направьте обратный прокси на адрес, указанный в Compose.

Настройки можно задать в `.env` в корне:

| Переменная | Назначение | По умолчанию |
| --- | --- | --- |
| `SITE_URL` | Публичный HTTPS-адрес сайта без пути. Используется при сборке для canonical, sitemap и превью в соцсетях. | Пусто |
| `PORTFOLIO_HOST` | Адрес, на котором Docker публикует порт. | `127.0.0.1` |
| `PORTFOLIO_PORT` | Порт сайта на хосте. | `3000` |

После изменения `SITE_URL` запустите сборку образа заново.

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

Контакты, стек и список проектов находятся в `frontend/src/data/index.ts`. Превью сайтов лежат в `frontend/public/images`, а ссылки в карточках открывают текущие версии проектов. Шрифты собираются вместе с приложением.

<details>
<summary>Иллюстрация главного экрана</summary>

`frontend/public/images/compute-stack.webp` создана встроенным инструментом ImageGen.

> Use case: stylized-concept. Asset type: square website hero art for a backend developer's dark technical portfolio. Create a premium, photorealistic studio 3D render of a floating stack of three square compute modules in a three-quarter isometric view. Dark anodized graphite, precise machined ribs and vents, a smoked glass processor on top showing a subtle etched circuit pattern. Thin vivid mint-green light traces travel around the layers and through the center. The modules align vertically into one clean sculptural object. Center it, include the entire form with generous space on all sides, and let the object occupy roughly 70 percent of the frame. Use a seamless nearly black green-tinted studio environment (#0b1210) with subtle green atmospheric bloom under the object, crisp edges and a quiet background. High contrast technical product photography, refined contemporary editorial art direction, restrained mint-green palette. Image only. No type, numbers, logos, watermarks, interface panels, planets or people.

</details>
