import { describe, it, expect } from 'vitest';
import { resolveAvatarUrl, memberAvatarUrl, isLocalAvatar } from '../../src/utils/avatar';
import { MASTER_CARDS } from '../../src/data/cards';

describe('랭킹 프로필 사진', () => {
  it('구글·카카오 외부 사진은 엔믹스 멤버 카드 사진으로 바꾼다', () => {
    const google = 'https://lh3.googleusercontent.com/a/abc=s96-c';
    const kakao = 'http://k.kakaocdn.net/dn/xyz/img_640x640.jpg';
    for (const url of [google, kakao, '', undefined, null, '//evil.example/a.png']) {
      const out = resolveAvatarUrl(url, 'goog_user1', 'SULLYOON');
      expect(isLocalAvatar(out)).toBe(true);
      const card = MASTER_CARDS.find(c => c.image === out);
      expect(card?.member).toBe('SULLYOON');
    }
  });

  it('이미 앱 이미지면 그대로 둔다', () => {
    expect(resolveAvatarUrl('/cards/card_003.webp', 'u', 'LILY')).toBe('/cards/card_003.webp');
  });

  it('같은 사용자는 항상 같은 사진, 다른 사용자는 사진이 갈린다', () => {
    expect(memberAvatarUrl('goog_a', 'HAEWON')).toBe(memberAvatarUrl('goog_a', 'HAEWON'));
    const set = new Set(Array.from({ length: 30 }, (_, i) => memberAvatarUrl(`goog_${i}`, 'HAEWON')));
    expect(set.size).toBeGreaterThan(5);
  });

  it('최애 멤버가 없으면 여섯 멤버 중 하나에서 고른다', () => {
    const members = new Set(
      Array.from({ length: 60 }, (_, i) => MASTER_CARDS.find(c => c.image === memberAvatarUrl(`kakao_${i}`))?.member),
    );
    expect([...members].every(m => ['LILY', 'HAEWON', 'SULLYOON', 'BAE', 'JIWOO', 'KYUJIN'].includes(m!))).toBe(true);
    expect(members.size).toBeGreaterThan(1);
  });
});
