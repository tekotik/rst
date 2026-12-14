'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function TelegramScanner() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleScan() {
    setError('');
    const raw = url.trim()
      .replace(/^https?:\/\/t\.me\//, '') // убрать https://t.me/
      .replace(/^@/, ''); // убрать @

    if (!raw) {
      setError('Укажите имя канала (например, @channel)');
      return;
    }

    setLoading(true);

    try {
      const resp = await fetch(`/api/fetch-tg-info?username=${encodeURIComponent(raw)}`);
      const data = await resp.json();

      if (!data.ok) {
        setError(data.error || 'Канал не найден');
        setLoading(false);
        return;
      }

      // Направление на /dobavit-ofert с предзаполненными полями
      const sp = new URLSearchParams();
      if (data.name) sp.set('name', data.name);
      sp.set('handle', `@${raw}`);
      sp.set('network', 'Telegram');

      window.location.href = `/dobavit-ofert?${sp.toString()}`;
    } catch {
      setError('Не удалось загрузить данные');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <label
        htmlFor="tg-channel"
        className="text-sm font-medium text-ink"
      >
        Разместить свой канал или чат для бартера
      </label>

      <div className="flex gap-2">
        <input
          id="tg-channel"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="@channel или https://t.me/channel"
          disabled={loading}
          className="min-h-[46px] flex-1 px-4 rounded-xl bg-white border border-line text-sm placeholder:text-muted focus:border-accent focus:outline-none disabled:bg-paper"
        />
        <button
          onClick={handleScan}
          disabled={loading || !url.trim()}
          className="min-h-[46px] px-5 rounded-xl bg-accent hover:bg-accent-dark disabled:opacity-50 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
        >
          {loading ? 'Загрузка...' : 'Разместить'}
          {!loading && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>

      {error && (
        <p className="text-[13px] text-[#B91C1C]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
