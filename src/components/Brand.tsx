import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function Brand() {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} - ${SITE.subtitle}: на главную`}
      className="flex items-center gap-2 shrink-0 group"
    >
      <Image
        src="/logo.png"
        width={40}
        height={40}
        alt=""
        aria-hidden="true"
        sizes="40px"
        priority
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] object-contain"
      />
      <span className="flex flex-col leading-none gap-1">
        <span className="font-display text-xl font-bold tracking-tight text-ink">{SITE.name}</span>
        <span className="text-[10px] tracking-tight text-muted group-hover:text-ink-soft transition-colors">
          {SITE.subtitle}
        </span>
      </span>
    </Link>
  );
}
