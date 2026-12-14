# РСТ - бартерная биржа рекламы

Сервис на Next.js (App Router, `output: standalone`). Все страницы отдаются сервером: анкету, площадку и статью
поисковик видит в HTML без запуска JavaScript.

## Страницы

| Адрес | Что индексируется |
| --- | --- |
| `/` | подборка анкет, шаги обмена, FAQ |
| `/katalog`, `/katalog?str=N` | каталог с пагинацией ссылками |
| `/katalog/{анкета}` | страница предложения + schema.org ItemPage/Service |
| `/set/{площадка}` | посадочные под Telegram, TikTok, YouTube, Instagram, VK, Дзен |
| `/statei`, `/statei/{статья}` | разборы обмена + Article/FAQPage |
| `/dobavit-ofert` | форма анкеты, серверная проверка полей |
| `/kak-eto-rabotaet`, `/voprosy-otvety`, `/o-proekte`, `/kontakty`, `/pravila`, `/obrabotka-dannyh` | служебные разделы |
| `/robots.txt`, `/sitemap.xml`, `/feed.xml`, `/manifest.webmanifest` | техника для поисковиков |

## Переменные окружения

| Переменная | Назначение |
| --- | --- |
| `SITE_URL` | абсолютный адрес сайта; из него строятся canonical, sitemap, og:image |
| `PORT` / `HOSTNAME` | порт и адрес прослушивания сервера |
| `RST_DATA_DIR` | папка с анкетами, добавленными через форму (по умолчанию `./data`) |
| `SITE_EMAIL`, `SITE_TELEGRAM` | контакты для раздела «О проекте» и `Organization` |
| `SITE_NOINDEX=1` | закрыть сайт от индексации на время проверки |

Локально: `cp .env.example .env.local`, затем `npm install && npm run dev`.

## Сборка и запуск

```bash
npm ci
SITE_URL=http://94.72.141.91:8091 npm run build
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static
PORT=3001 HOSTNAME=127.0.0.1 node .next/standalone/server.js
```

`SITE_URL` задаётся именно при сборке: карта сайта и canonical печатаются в готовом HTML.

## Проверки

```bash
npm run seo      # качество русского текста на страницах (без посторонних букв и склеек)
node scripts/seo-audit.mjs http://127.0.0.1:3001   # коды ответов, title/description, H1, canonical, alt, разметка, карта сайта
```

## Как добавление анкет работает

Форма пишет анкету в `data/offers.user.json` (атомарная запись: временный файл + перенос). Файл вне репозитория,
поэтому пересборка и `git pull` анкеты участников не стирают. Сайд-эффект сборки не нужен: страница каталога
пересобирается по `revalidate = 3600`.
