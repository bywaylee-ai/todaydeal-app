import { Heart, Package, type LucideIcon } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View, type PressableProps } from 'react-native';

import { useI18n } from '@/i18n';
import { formatPrice, formatRelativeTime } from '@/lib/format';
import { colors, fontFor, photo, radius, spacing, type } from '@/theme';

import { Badge, type BadgeKind } from './Badge';
import { Icon } from './Icon';

export type DealState = 'active' | 'reserved' | 'sold';

export type ListingCardProps = Omit<PressableProps, 'children' | 'style'> & {
  title: string;
  /** VND */
  price: number;
  /** 지역 이름(서버 값 그대로) */
  region: string;
  postedAt: Date | string | number;
  imageUri?: string;
  /** 사진이 없을 때 보여 줄 카테고리 라인 아이콘 */
  placeholderIcon?: LucideIcon;
  likes?: number;
  state?: DealState;
  /** 최대 두 개까지만 보여 줍니다. */
  badges?: BadgeKind[];
};

/**
 * 목록 그리드의 상품 카드: 사진(1:1) → 제목(2줄) → 가격(ink 굵게) → 지역·시간 → 배지.
 * 테두리·그림자 없이 여백만. 그리드 간격은 부모가 정합니다(가로 12, 세로 20).
 */
export function ListingCard({
  title,
  price,
  region,
  postedAt,
  imageUri,
  placeholderIcon = Package,
  likes,
  state = 'active',
  badges = [],
  ...rest
}: ListingCardProps) {
  const { t, lang } = useI18n();
  const sold = state === 'sold';
  const muted = sold ? { color: colors.inkMuted } : null;
  const priceText = formatPrice(price, lang);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[title, priceText, region, sold ? t('badge.sold') : state === 'reserved' ? t('badge.reserved') : null]
        .filter(Boolean)
        .join(', ')}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      {...rest}
    >
      <View style={styles.photo}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={StyleSheet.absoluteFill} resizeMode="cover" />
        ) : (
          <Icon icon={placeholderIcon} size={48} color={colors.inkMuted} style={styles.glyph} />
        )}

        {state === 'reserved' ? (
          <View style={styles.bandReserved}>
            <Text style={[type('micro', lang), styles.bandText, { fontFamily: fontFor(lang, 700) }]}>{t('badge.reserved')}</Text>
          </View>
        ) : null}

        {sold ? (
          <View style={styles.soldOverlay}>
            <Text style={[type('bodyStrong', lang), styles.soldText]}>{t('badge.sold')}</Text>
          </View>
        ) : null}

        {!sold && likes !== undefined ? (
          <View style={[styles.heart, state === 'reserved' && styles.heartAboveBand]} accessibilityLabel={t('listing.likes', { count: likes })}>
            <Icon icon={Heart} size={14} />
            <Text style={[type('micro', lang), styles.heartText]}>{likes}</Text>
          </View>
        ) : null}
      </View>

      <Text style={[type('cardTitle', lang), styles.title, muted]} numberOfLines={2}>
        {title}
      </Text>
      <Text style={[type('price', lang), muted]} numberOfLines={1}>
        {priceText}
      </Text>
      <Text style={[type('caption', lang), styles.meta]} numberOfLines={1}>
        {region} · {formatRelativeTime(postedAt, t)}
      </Text>
      {badges.length > 0 ? (
        <View style={styles.badges}>
          {badges.slice(0, 2).map((b) => (
            <Badge key={b} kind={b} />
          ))}
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, gap: 6, minWidth: 0 },
  pressed: { opacity: 0.85 },
  photo: {
    aspectRatio: photo.aspectRatio,
    borderRadius: photo.radius,
    backgroundColor: colors.surface2,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: { opacity: 0.55 },
  bandReserved: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.reserved,
  },
  bandText: { fontSize: 12, lineHeight: 16, color: colors.onReserved },
  soldOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.scrim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  soldText: { color: colors.bg },
  heart: {
    position: 'absolute',
    right: spacing.s2,
    bottom: spacing.s2,
    height: 26,
    paddingHorizontal: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.glass,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  heartAboveBand: { bottom: 28 + spacing.s2 },
  heartText: { fontSize: 12 },
  title: { marginTop: 2 },
  meta: { color: colors.inkMuted, fontSize: 12, lineHeight: 16 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
});
