import { ShieldCheck } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { useI18n, type MessageKey } from '@/i18n';
import { colors, radius, type } from '@/theme';

import { Icon } from './Icon';

/** 색마다 뜻이 하나입니다. 장식으로 쓰지 않고, 한 카드에 두 개까지만. */
export type BadgeKind = 'safe' | 'priceDrop' | 'hot' | 'new' | 'reserved' | 'sold';

const look: Record<BadgeKind, { bg: string; fg: string; label: MessageKey }> = {
  /** 매니저 확인 거래 가능 */
  safe: { bg: colors.safeSoft, fg: colors.safe, label: 'badge.safe' },
  /** 판매자가 가격을 내림 */
  priceDrop: { bg: colors.accentSoft, fg: colors.accentInk, label: 'badge.priceDrop' },
  /** 운영자가 고른 좋은 가격. 금색 위 글자는 검정. */
  hot: { bg: colors.accent, fg: colors.onAccent, label: 'badge.hot' },
  /** 마지막 방문 뒤 올라온 글 */
  new: { bg: colors.primarySoft, fg: colors.primaryStrong, label: 'badge.new' },
  /** 거래 약속이 잡힘 */
  reserved: { bg: colors.reservedSoft, fg: colors.reserved, label: 'badge.reserved' },
  /** 끝난 거래 */
  sold: { bg: colors.surface2, fg: colors.inkMuted, label: 'badge.sold' },
};

export function Badge({ kind }: { kind: BadgeKind }) {
  const { t, lang } = useI18n();
  const l = look[kind];
  return (
    <View style={[styles.badge, { backgroundColor: l.bg }]}>
      {kind === 'safe' ? <Icon icon={ShieldCheck} size={12} color={l.fg} /> : null}
      <Text style={[type('micro', lang), { color: l.fg }]} numberOfLines={1}>
        {t(l.label)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: radius.sm,
  },
});
