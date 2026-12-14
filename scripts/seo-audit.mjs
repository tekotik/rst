/**
 * Приёмка SEO числами по живому серверу: проверяет ответы, мета, заголовки, разметку,
 * перелинковку и карту сайта. Запуск: node scripts/seo-audit.mjs [базовый адрес]
 */
const BASE = (process.argv[2] ?? 'http://127.0.0.1:3111').replace(/\/$/, '');

const pages = [
  '/',
  '/katalog',
  '/katalog?str=2',
  '/set/telegram',
  '/set/tiktok',
  '/set/youtube',
  '/set/instagram',
  '/set/vk',
  '/set/dzen',
  '/kak-eto-rabotaet',
  '/statei',
  '/voprosy-otvety',
  '/dobavit-ofert',
  '/o-proekte',
  '/pravila',
  '/obrabotka-dannyh',
  '/kontakty',
  '/poisk?q=telegram',
  '/404-proverka',
];

const issues = [];
const rows = [];
const titles = new Map();
const descriptions = new Map();
const internalLinks = new Set();

function note(page, problem) {
  issues.push(`${page}: ${problem}`);
}

function pick(html, pattern) {
  const match = html.match(pattern);
  return match ? match[1].trim() : '';
}

function decode(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ');
}

async function get(path) {
  const response = await fetch(`${BASE}${path}`, { redirect: 'manual' });
  const body = await response.text();
  return { response, body };
}

function textLength(html) {
  const withoutScripts = html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  return withoutScripts.replace(/\s+/g, ' ').trim().length;
}

for (const path of pages) {
  const { response, body } = await get(path);
  const html = body;
  const status = response.status;
  const expected = path === '/404-proverka' ? 404 : 200;

  if (status !== expected) note(path, `код ответа ${status}, ожидался ${expected}`);
  if (status !== 200) {
    rows.push({ path, status, title: '-', h1: '-', слов: '-', канон: '-', разметка: 0 });
    continue;
  }

  const title = decode(pick(html, /<title[^>]*>([\s\S]*?)<\/title>/));
  const description = decode(pick(html, /<meta name="description" content="([^"]*)"/));
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1]));
  const ogImage = pick(html, /<meta property="og:image" content="([^"]*)"/);
  const images = [...html.matchAll(/<img\b[^>]*>/g)];
  const noAlt = images.filter((tag) => !/\balt="[^"]+"/.test(tag[0])).length;
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const words = textLength(html);

  if (!title) note(path, 'пустой title');
  if (title.length > 65) note(path, `title длиннее 65 знаков: ${title.length}`);
  if (!description) note(path, 'нет meta description');
  if (description.length > 175) note(path, `description длиннее 175 знаков: ${description.length}`);
  if (h1s.length !== 1) note(path, `заголовков H1: ${h1s.length}`);
  if (!canonical) note(path, 'нет canonical');
  if (canonical && !/^https?:\/\//.test(canonical)) note(path, `canonical не абсолютный: ${canonical}`);
  if (canonical && /^https?:\/\//.test(canonical) && new URL(canonical).host !== new URL(BASE).host) {
    note(path, `canonical указывает на другой хост: ${canonical}`);
  }
  if (!ogImage) note(path, 'нет og:image');
  if (noAlt) note(path, `изображений без alt: ${noAlt}`);
  if (words < 900 && path !== '/poisk?q=telegram') note(path, `мало текста на странице: ${words} знаков`);

  ldBlocks.forEach((block, index) => {
    try {
      JSON.parse(block[1]);
    } catch {
      note(path, `разметка №${index + 1} не читается как JSON`);
    }
  });

  if (path === '/404-proverka') note(path, 'страница ошибки отдала код 200');

  const seen = titles.get(title) ?? [];
  seen.push(path);
  titles.set(title, seen);

  const seenDescriptions = descriptions.get(description) ?? [];
  seenDescriptions.push(path);
  descriptions.set(description, seenDescriptions);

  for (const match of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (!match[1].startsWith('/_next') && !match[1].includes('.')) internalLinks.add(match[1]);
  }

  rows.push({
    path,
    status,
    title: `${title.length}`,
    h1: h1s.length,
    слов: words,
    канон: canonical ? 'есть' : 'нет',
    разметка: ldBlocks.length,
  });
}

const duplicateTitles = [...titles.entries()].filter(([, list]) => list.length > 1);
const duplicateDescriptions = [...descriptions.entries()].filter(([, list]) => list.length > 1);
duplicateTitles.forEach(([, list]) => note('дубли', `одинаковый title на страницах ${list.join(', ')}`));
duplicateDescriptions.forEach(([, list]) => note('дубли', `одинаковый description на страницах ${list.join(', ')}`));

const broken = [];
for (const link of [...internalLinks].sort()) {
  const response = await fetch(`${BASE}${link}`, { redirect: 'manual' });
  if (response.status >= 400) broken.push(`${link} -> ${response.status}`);
}
broken.forEach((item) => note('перелинковка', `битая ссылка ${item}`));

const robots = await get('/robots.txt');
const feed = await get('/feed.xml');
if (!/sitemap/i.test(robots.body)) note('/robots.txt', 'нет строки Sitemap');
if (/Disallow: \/$/i.test(robots.body)) note('/robots.txt', 'закрыт весь сайт (признак staging)');
if (!feed.body.includes('<rss')) note('/feed.xml', 'ответ не похож на RSS');

const sitemap = await get('/sitemap.xml');
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) note('/sitemap.xml', 'пустая карта сайта');
let sitemapBad = 0;
for (const url of urls) {
  const parsed = new URL(url);
  const path = `${parsed.pathname}${parsed.search}`;
  if (parsed.host !== new URL(BASE).host) note('/sitemap.xml', `адрес с другим хостом: ${url}`);
  const response = await fetch(`${BASE}${path}`, { redirect: 'manual' });
  if (response.status !== 200) {
    sitemapBad += 1;
    note('/sitemap.xml', `адрес отдаёт ${response.status}: ${path}`);
  }
  const html = await response.text();
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  if (canonical && new URL(canonical).pathname !== parsed.pathname) {
    note('/sitemap.xml', `canonical расходится с адресом карты: ${path}`);
  }
}

for (const path of ['/robots.txt', '/sitemap.xml', '/feed.xml', '/manifest.webmanifest', '/icon.svg', '/opengraph-image']) {
  const response = await fetch(`${BASE}${path}`);
  const type = response.headers.get('content-type') ?? '';
  if (response.status !== 200) note(path, `код ответа ${response.status}`);
  console.log('техника:', path, response.status, type);
}

console.log('Адрес проверки:', BASE);
console.table(rows);
console.log('Уникальных title:', titles.size, 'из', pages.length - 1, 'страниц');
console.log('Уникальных description:', descriptions.size, 'из', pages.length - 1);
console.log('Внутренних ссылок проверено:', internalLinks.size, 'битых:', broken.length);
console.log('URL в карте сайта:', urls.length, 'ошибок:', sitemapBad);
console.log('Замечаний:', issues.length);
issues.forEach((item) => console.log(' -', item));
process.exit(issues.length ? 1 : 0);
