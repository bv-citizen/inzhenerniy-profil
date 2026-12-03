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
