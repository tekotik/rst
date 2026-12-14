import { ogPoster } from '@/lib/og';
import { offerBySlug } from '@/lib/offers';
import { formatReach } from '@/lib/offers';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type Params = { slug: string } | Promise<{ slug: string }>;

export async function generateImageMetadata(params: Params) {
  const { slug } = await Promise.resolve(params);
  const offer = await offerBySlug(slug);
  if (!offer) return [];

  return {
    id: slug,
    alt: `${offer.name}: ${offer.title} - бартер рекламой`,
  };
}

export default async function OpengraphImage({ params }: { params: Params }) {
  const { slug } = await Promise.resolve(params);
  const offer = await offerBySlug(slug);

  if (!offer) {
    return ogPoster({ eyebrow: 'Каталог', title: 'Анкета недоступна' });
  }

  return ogPoster({
    eyebrow: `${offer.network}, ${offer.topic}`,
    title: offer.title,
    meta: [`охват ${formatReach(offer.reach)}`, offer.format, `ищет: ${offer.seeking}`],
    note: offer.name,
  });
}
