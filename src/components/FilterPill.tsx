import { ChevronDown, type LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { useI18n } from '@/i18n';
import { colors, fontFor, radius, size, spacing, stroke } from '@/theme';

import { Icon } from './Icon';

export type FilterPillProps = Omit<PressableProps, 'children' | 'style'> & {
  /** 값이 있으면 이름 대신 값을 보여 줍니다("나짱", "500만₫ 이하"). */
  label: string;
  selected?: boolean;
  /** safe: 안전거래 필터만 선택 색이 옥색입니다. */
  tone?: 'default' | 'safe';
  /** alert: 줄 끝 점선 알약 "이 검색 알림 받기" */
  variant?: 'filter' | 'alert';
  icon?: LucideIcon;
  /** 누르면 시트가 열리는 필터에 아래 화살표 */
  chevron?: boolean;
};

/** 목록 위 한 줄짜리 알약 필터. 높이 34, 기본은 흰 바탕 + line 테두리. */
export function FilterPill({ label, selected, tone = 'default', variant = 'filter', icon, chevron, ...rest }: FilterPillProps) {
  const { lang } = useI18n();
  const on = selected && variant === 'filter';
  const palette = on
    ? tone === 'safe'
      ? { bg: colors.safeSoft, border: colors.safe, fg: colors.safe }
      : { bg: colors.primarySoft, border: colors.primary, fg: colors.primaryStrong }
    : { bg: colors.bg, border: variant === 'alert' ? colors.inkMuted : colors.line, fg: colors.ink };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!on }}
      hitSlop={{ top: 5, bottom: 5 }}
      style={({ pressed }) => [
        styles.pill,
        { backgroundColor: pressed && !on ? colors.surface2 : palette.bg, borderColor: palette.border },
        variant === 'alert' && styles.dashed,
      ]}
      {...rest}
    >
      {icon ? <Icon icon={icon} size={16} color={palette.fg} /> : null}
      <Text style={[styles.label, { color: palette.fg, fontFamily: fontFor(lang, on ? 600 : 500) }]} numberOfLines={1}>
        {label}
      </Text>
      {chevron ? <Icon icon={ChevronDown} size={16} color={palette.fg} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    height: size.pill,
    paddingHorizontal: spacing.s3,
    borderRadius: radius.pill,
    borderWidth: stroke.hairline,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s1,
    flexShrink: 0,
  },
  dashed: { borderStyle: 'dashed' },
  label: { fontSize: 14, lineHeight: 18 },
});
