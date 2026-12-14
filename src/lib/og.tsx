import { ImageResponse } from 'next/og';
import fs from 'fs';
import path from 'path';
import { SITE } from '@/lib/site';

type OgFont = { name: string; data: ArrayBuffer; weight: 400 | 600 | 700; style: 'normal' };

let cached: OgFont[] | null = null;

/**
 * Рендер обложек читает только статичные начертания: встроенный в Next парсер шрифтов
 * не разбирает переменный файл. Слаги весов лежат рядом с woff2 и попадают в репозиторий.
 */
function manrope(): OgFont[] {
  if (cached) return cached;
  cached = ([400, 600, 700] as const).map((weight) => {
    const file = path.join(process.cwd(), 'public', 'fonts', `manrope-${weight}.ttf`);
    return {
      name: 'Manrope',
      data: new Uint8Array(fs.readFileSync(file)).buffer as ArrayBuffer,
      weight,
      style: 'normal' as const,
    };
  });
  return cached;
}

export interface PosterInput {
  eyebrow: string;
  title: string;
  meta?: string[];
  note?: string;
}

/**
 * Обложка для соцсетей и мессенджеров: генерируется на сервере, поэтому у каждой анкеты,
 * площадки и статьи своя картинка без хранения тысяч файлов.
 */
export function ogPoster({ eyebrow, title, meta = [], note }: PosterInput) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          backgroundColor: '#141413',
          color: '#FFFFFF',
          fontFamily: 'Manrope',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 16, height: 52, backgroundColor: '#2563EB', display: 'flex' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>{SITE.name}</div>
            <div style={{ fontSize: 24, color: '#B9B9B2', letterSpacing: -0.5 }}>{eyebrow}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              fontSize: title.length > 62 ? 52 : 66,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: -2,
              display: 'flex',
            }}
          >
            {title}
          </div>
          {meta.length > 0 && (
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              {meta.map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    padding: '12px 22px',
                    borderRadius: 999,
                    backgroundColor: '#242422',
                    border: '2px solid #35352F',
                    fontSize: 26,
                    color: '#E8E8E2',
                    letterSpacing: -0.5,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 26, color: '#9B9B94', letterSpacing: -0.5 }}>
            {note ?? 'Обмен размещениями без бюджета'}
          </div>
          <div style={{ fontSize: 26, color: '#9B9B94', letterSpacing: -0.5 }}>
            {SITE.url.replace(/^https?:\/\//, '')}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: manrope(),
    },
  );
}
