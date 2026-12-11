# Інженерний профіль — сайт

Статичний сайт (HTML + CSS), без збірки. Публікується на Cloudflare Pages з гілки `main`.

- `index.html` — головна
- `kursy/<slug>/index.html` — сторінки курсів
- `assets/` — стилі, скрипт, зображення
- `404.html` — сторінка «не знайдено»

Налаштування Cloudflare Pages: Framework preset — None, Build command — порожньо, Build output directory — `/`.

## Технічні примітки
- `_headers` — заголовки безпеки (CSP тощо) і кешування; `.assetsignore` — файли, які не публікуються.
- CSS і JS кешуються браузером на рік, тому після кожної зміни `assets/style.css` чи `assets/main.js` треба збільшити `?v=…` у підключеннях на всіх сторінках.
- Шрифти Manrope і Roboto Mono лежать в `assets/fonts/` (woff2), Google Fonts не використовуються.
- `sitemap.xml`, `robots.txt`, JSON-LD (Organization, Course, FAQPage) — для пошуку.
- Аналітика: перед `</body>` є місце для фрагмента Cloudflare Web Analytics; кнопки форм мають `data-track`.

## Чат-бот «Запитати ШІ-помічника»
- Кнопка й вікно чату: `assets/chat.js` і `assets/chat.css` (підключені на всіх сторінках).
- Відповіді дає Worker `worker/index.js` за адресою `POST /api/chat` через Workers AI (модель задано в `wrangler.jsonc`, змінна `MODEL`; запасна — Llama 4 Scout).
- Бот відповідає лише з бази знань `worker/kb.js`: сайт і відкриті презентації. Внутрішні дані команди й персональні дані туди не додавати.
- Ліміт: 6 запитів на хвилину з однієї IP-адреси. Безкоштовно Workers AI дає 10 000 «нейронів» на добу; коли їх вичерпано, бот пропонує написати на inzhenernyi@sami.education.
- Публікація: `npx wrangler deploy` бере налаштування з `wrangler.jsonc` (статичні файли + Worker + Workers AI).
