import { promises as fs } from 'fs';
import path from 'path';

/**
 * Проверка русскоязычного текста исходников: посторонние алфавиты, тире вместо дефиса,
 * склейка кириллицы с латиницей и латинские слова вне списка разрешённых названий.
 * Латинские слова проверяются только в строковых литералах, то есть в тексте страниц.
 * Комментариям разрешены технические термины, но не посторонние алфавиты и не тире.
 */

const ROOT = path.resolve(process.cwd(), 'src');

/** Названия сервисов, форматов и технические обозначения, которые остаются латиницей. */
const ALLOW_LATIN = new Set([
  'telegram', 'tiktok', 'youtube', 'instagram', 'vk', 'dzen', 'reels', 'shorts', 'saas', 'email', 'utm',
  'rst', 'payflow', 'grid', 'design', 'pure', 'rituals', 'tech', 'digest', 'ru', 'ui', 'code', 'show',
  'marketing', 'dry', 'urban', 'public', 'indie', 'faststart', 'tt', 'econ', 'fingers', 'studio', 'sveta',
  'kadr', 'montage', 'biz', 'club', 'habit', 'neuro', 'practice', 'json', 'html', 'css', 'svg', 'png',
  'webp', 'avif', 'url', 'http', 'https', 'lcp', 'cls', 'gmp', 'seo', 'id', 'api', 'node',
]);

const CJK = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af]/g;
const DASH = /[\u2014\u2013]/g;
const GLUED = /[А-Яа-яЁё][A-Za-z]{2,}|[A-Za-z]{2,}[А-Яа-яЁё]/g;

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(ts|tsx)$/.test(entry.name)) yield full;
  }
}

function stripInterpolation(text) {
  return text.replace(/\$\{[^}]*\}/g, ' ');
}

/** Литералы и комментарии строки, в которых есть кириллица. */
function russianSegments(line) {
  const segments = [];
  const withoutComments = line.replace(/\/\/.*$/, '').replace(/\/\*.*?\*\//g, '');
  const re = /'([^'\n]*)'|"([^"\n]*)"|`([^`\n]*)`/g;
  let m;
  while ((m = re.exec(withoutComments))) {
    const text = m[1] ?? m[2] ?? m[3] ?? '';
    if (/[А-Яа-яЁё]/.test(text)) segments.push({ text, kind: 'copy' });
  }
  const comment = (line.match(/\/\/(.*)$/) ?? line.match(/\/\*(.*)/))?.[1];
  if (comment && /[А-Яа-яЁё]/.test(comment)) segments.push({ text: comment, kind: 'comment' });
  return segments;
}

const problems = [];
let checkedLines = 0;
let segments = 0;

for await (const file of walk(ROOT)) {
  const lines = (await fs.readFile(file, 'utf8')).split('\n');
  lines.forEach((line, index) => {
    const found = russianSegments(line);
    if (!found.length) return;
    checkedLines += 1;
    for (const { text, kind } of found) {
      segments += 1;
      const clean = stripInterpolation(text);
      const where = `${path.relative(ROOT, file)}:${index + 1}`;
      const preview = text.trim().slice(0, 60);
      if (CJK.test(clean)) problems.push(`${where} [${kind}] посторонний алфавит: ${preview}`);
      CJK.lastIndex = 0;
      if (DASH.test(clean)) problems.push(`${where} [${kind}] тире вместо дефиса: ${preview}`);
      DASH.lastIndex = 0;
      if (kind === 'copy') {
        const glued = clean.match(GLUED);
        if (glued) problems.push(`${where} склейка кириллицы с латиницей (${glued.join(', ')}): ${preview}`);
        GLUED.lastIndex = 0;
        const words = clean.match(/[A-Za-z]{2,}/g) ?? [];
        const foreign = [...new Set(words.filter((w) => !ALLOW_LATIN.has(w.toLowerCase())))];
        if (foreign.length) problems.push(`${where} латинские слова (${foreign.join(', ')}): ${preview}`);
      }
    }
  });
}

console.log(`Строк с русским текстом: ${checkedLines}, фрагментов: ${segments}, нарушений: ${problems.length}`);
for (const problem of problems) console.log('  ' + problem);
process.exit(problems.length ? 1 : 0);
