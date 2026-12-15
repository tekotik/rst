import { createHash, randomBytes } from 'crypto';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = process.env.RST_DATA_DIR ?? path.join(process.cwd(), 'data');
const OWNERS_FILE = path.join(DATA_DIR, 'owners.json');

export type OwnersMap = Record<string, string>;

/** Ключ редактирования выдаётся один раз при публикации и хранится в браузере автора. */
export function newEditKey(): string {
  return randomBytes(16).toString('hex');
}

export function hashEditKey(key: string): string {
  return createHash('sha256').update(key).digest('hex');
}

async function readOwners(): Promise<OwnersMap> {
  try {
    const raw = await fs.readFile(OWNERS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as OwnersMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

async function writeOwners(map: OwnersMap): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${OWNERS_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(map, null, 2), 'utf8');
  await fs.rename(tmp, OWNERS_FILE);
}

export async function claimOffer(slug: string, editKey: string): Promise<void> {
  const map = await readOwners();
  map[slug] = hashEditKey(editKey);
  await writeOwners(map);
}

export async function isOfferOwner(slug: string, editKey: string | undefined): Promise<boolean> {
  if (!slug || !editKey) return false;
  const map = await readOwners();
  return Boolean(map[slug]) && map[slug] === hashEditKey(editKey);
}

/** Кука браузера автора: карта slug -> ключ редактирования. */
export const OWNER_COOKIE = 'rst_my_offers';
