import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[720px] px-4 sm:px-6 py-12 flex flex-col gap-5">
      <p className="text-[13px] text-muted">Страница не найдена</p>
      <h1 className="font-display text-[30px] sm:text-[38px] font-bold tracking-tight leading-[1.1]">
        Такой страницы в каталоге нет
      </h1>
      <p className="text-[15px] text-ink-soft leading-relaxed">
        Анкету могли снять с публикации или адрес изменился. Ссылки ниже работают: с них удобнее продолжить подбор
        партнёра для обмена размещениями.
      </p>
      <nav aria-label="Разделы сайта" className="flex flex-wrap gap-2">
        {[
          { href: '/katalog', label: 'Каталог участников' },
          { href: '/set/telegram', label: 'Каналы Telegram' },
          { href: '/set/vk', label: 'Сообщества ВКонтакте' },
          { href: '/dobavit-ofert', label: 'Добавить анкету' },
          { href: '/statei', label: 'Статьи об обмене' },
          { href: '/voprosy-otvety', label: 'Вопросы и ответы' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="inline-flex min-h-[44px] items-center px-4 rounded-full bg-white border border-[#E5E5E0] text-[13px] font-medium text-ink hover:border-[#2563EB]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
