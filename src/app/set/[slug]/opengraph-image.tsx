import { ogPoster } from '@/lib/og';
import { NETWORK_BY_SLUG } from '@/lib/site';
import { offersByNetwork } from '@/lib/offers';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type Params = { slug: string } | Promise<{ slug: string }>;

export default async function OpengraphImage({ params }: { params: Params }) {
  const { slug } = await Promise.resolve(params);
  const network = NETWORK_BY_SLUG.get(slug);

  if (!network) {
    return ogPoster({ eyebrow: 'Каталог', title: 'Площадка не найдена' });
  }

  const offers = await offersByNetwork(network.name as never);

  return ogPoster({
    eyebrow: 'Площадка каталога',
    title: network.h1,
    meta: [network.name, `анкет: ${offers.length}`, 'обмен размещениями'],
    note: 'Условия обмена и подбор партнёра',
  });
}
