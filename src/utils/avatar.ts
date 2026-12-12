import { MASTER_CARDS } from '../data/cards';

/** 프로필 사진으로 쓸 수 있는 멤버 (카드 데이터의 member 값) */
const AVATAR_MEMBERS = ['LILY', 'HAEWON', 'SULLYOON', 'BAE', 'JIWOO', 'KYUJIN'] as const;

const FALLBACK_AVATAR = '/cards/card_001.webp';

/** 앱 안의 이미지 경로인지 (구글·카카오 등 외부 프로필 사진은 false) */
export function isLocalAvatar(url: unknown): url is string {
  return typeof url === 'string' && url.startsWith('/') && !url.startsWith('//');
}

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(h, 31) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/**
 * 사용자 id로 정해지는 엔믹스 멤버 카드 사진.
 * 같은 사용자는 항상 같은 사진이 나온다. 최애 멤버가 정해져 있으면 그 멤버의 카드에서 고른다.
 */
export function memberAvatarUrl(seed: string, memberId?: string): string {
  const h = hashString(seed || 'nmixx');
  const member = (AVATAR_MEMBERS as readonly string[]).includes(memberId || '')
    ? memberId
    : AVATAR_MEMBERS[h % AVATAR_MEMBERS.length];
  const cards = MASTER_CARDS.filter(c => c.member === member && c.image && !c.isMystery);
  if (cards.length === 0) return FALLBACK_AVATAR;
  return cards[h % cards.length].image || FALLBACK_AVATAR;
}

/** 저장된 사진이 앱 이미지면 그대로, 외부 사진이거나 없으면 멤버 카드 사진으로 바꾼다. */
export function resolveAvatarUrl(avatarUrl: unknown, seed: string, memberId?: string): string {
  return isLocalAvatar(avatarUrl) ? avatarUrl : memberAvatarUrl(seed, memberId);
}
