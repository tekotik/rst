'use client';

import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function TelegramScanner() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ name: string; description?: string; searchParams: URLSearchParams } | null>(null);
  const [error, setError] = useState('');

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const raw = url.trim().replace(/^https?:\/\/t\.me\//, '').replace(/^@/, '');
    if (!raw) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const resp = await fetch(`/api/fetch-tg-info?username=${encodeURIComponent(raw)}`);
      const data = await resp.json();

      if (!data.ok) {
        setError(data.error || 'Канал не найден');
        setLoading(false);
        return;
      }

      // Формируем URL-параметры для передачи в форму
      const sp = new URLSearchParams();
      if (data.name) sp.set('name', data.name);
      sp.set('handle', `@${raw}`);
      sp.set('network', 'Telegram');

      setResult({ name: data.name, description: data.description, searchParams: sp });
    } catch {
      setError('Не удалось загрузить данные');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 pt-1">
      <form onSubmit={handleSearch} className="flex gap-2 max-w-[460px]">
        <label htmlFor="tg-input" className="sr-only">
          Telegram-канал для парсинга
        </label>
        <input
          id="tg-input"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="@channel или https://t.me/channel"
          autoComplete="off"
          disabled={loading || !!result}
          className="min-h-[46px] flex-1 px-4 rounded-xl bg-white border border-line text-sm placeholder:text-muted focus:border-accent focus:outline-none disabled:bg-paper"
        />
        <button
          type="submit"
          disabled={loading || !url.trim() || !!result}
          className="min-h-[46px] px-4 rounded-xl bg-accent hover:bg-accent-dark disabled:opacity-50 text-white text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          {loading ? 'Сканирую' : 'Парсить'}
        </button>
      </form>

      {result && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <div className="rounded-xl bg-paper border border-line px-3 py-2 text-sm text-ink-soft">
            Найдено:{' '}
            <span className="font-semibold text-ink">{result.name}</span>
            {result.description && (
              <>
                {' · '}
                <span className="max-w-xs truncate" title={result.description}>
                  {result.description.length > 50 ? result.description.slice(0, 50) + '…' : result.description}
                </span>
              </>
            )}
          </div>
          <a
            href={`/dobavit-ofert?${result.searchParams.toString()}`}
            className="min-h-[46px] px-5 rounded-xl bg-ink hover:bg-[#2a2a28] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            Создать предложение →
          </a>
        </div>
      )}

      {error && (
        <p className="text-[13px] text-[#B91C1C]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
