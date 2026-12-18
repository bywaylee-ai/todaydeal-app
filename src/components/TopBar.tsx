import { Bell, ChevronDown, ChevronLeft, Search, type LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useI18n } from '@/i18n';
import { colors, fontFor, radius, size, spacing, stroke, type } from '@/theme';

import { GlassBackground } from './GlassBackground';
import { Icon } from './Icon';

type IconAction = { icon: LucideIcon; label: string; onPress: () => void };

type Common = {
  /** 바 높이(상태 표시줄 포함)가 바뀔 때. 내용 위쪽 여백을 맞추는 데 씁니다. */
  onHeightChange?: (height: number) => void;
};

export type HomeTopBarProps = Common & {
  variant: 'home';
  region: string;
  onRegionPress?: () => void;
  onNotificationsPress?: () => void;
  onSearchPress?: () => void;
  /** 검색창 아래 한 줄(예: 알약 필터) */
  children?: ReactNode;
};

export type SubTopBarProps = Common & {
  variant: 'sub';
  title: string;
  onBack?: () => void;
  right?: IconAction;
};

export type TopBarProps = HomeTopBarProps | SubTopBarProps;

/**
 * 화면 위 반투명 바: glass + blur + 아래 1px line. 그림자 없음.
 * 화면 맨 위에 겹쳐 놓이고(position absolute), 내용이 바 아래로 지나가며 비칩니다.
 * home: 로고 · 지역 · 알림, 아래 검색창과 children.
 * sub: 뒤로 · 가운데 제목 · 오른쪽 아이콘 하나.
 */
export function TopBar(props: TopBarProps) {
  const insets = useSafeAreaInsets();
  const onLayout = (e: LayoutChangeEvent) => props.onHeightChange?.(e.nativeEvent.layout.height);

  return (
    <View style={[styles.wrap, { paddingTop: insets.top }]} onLayout={onLayout}>
      <GlassBackground />
      {props.variant === 'home' ? <HomeContent {...props} /> : <SubContent {...props} />}
    </View>
  );
}

function IconButton({ icon, label, onPress }: IconAction) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.iconBtn, pressed && { backgroundColor: colors.surface2 }]}
    >
      <Icon icon={icon} />
    </Pressable>
  );
}

function HomeContent({ region, onRegionPress, onNotificationsPress, onSearchPress, children }: HomeTopBarProps) {
  const { t, lang } = useI18n();
  return (
    <>
      <View style={[styles.row, styles.homeRow]}>
        <Text style={styles.wordmark} accessibilityRole="header">
          Today<Text style={{ color: colors.primary }}>Deal</Text>
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('topbar.region', { region })}
          onPress={onRegionPress}
          hitSlop={8}
          style={styles.region}
        >
          <Text style={[styles.regionText, { fontFamily: fontFor(lang, 600) }]}>{region}</Text>
          <Icon icon={ChevronDown} size={16} />
        </Pressable>
        <View style={styles.flex} />
        <IconButton icon={Bell} label={t('topbar.notifications')} onPress={() => onNotificationsPress?.()} />
      </View>
      <Pressable accessibilityRole="search" onPress={onSearchPress} style={styles.search}>
        <Icon icon={Search} size={20} color={colors.inkMuted} />
        <Text style={[type('body', lang), { color: colors.inkDisabled }]} numberOfLines={1}>
          {t('topbar.searchPlaceholder')}
        </Text>
      </Pressable>
      {children ? <View style={styles.below}>{children}</View> : null}
    </>
  );
}

function SubContent({ title, onBack, right }: SubTopBarProps) {
  const { t, lang } = useI18n();
  return (
    <View style={[styles.row, styles.subRow]}>
      <View style={styles.side}>
        {onBack ? <IconButton icon={ChevronLeft} label={t('topbar.back')} onPress={onBack} /> : null}
      </View>
      <Text style={[type('title', lang), styles.title]} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
      <View style={[styles.side, styles.sideRight]}>{right ? <IconButton {...right} /> : null}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 5,
    borderBottomWidth: stroke.hairline,
    borderBottomColor: colors.line,
  },
  row: { height: size.topbar, flexDirection: 'row', alignItems: 'center' },
  homeRow: { paddingLeft: spacing.s4, paddingRight: spacing.s2, gap: spacing.s2 },
  subRow: { paddingHorizontal: spacing.s1 },
  flex: { flex: 1 },
  // 로고 글자는 언어와 상관없이 Inter ExtraBold(로고 시안과 같음)
  wordmark: { fontFamily: 'Inter_800ExtraBold', fontSize: 21, lineHeight: 24, letterSpacing: -0.63, color: colors.ink },
  region: { flexDirection: 'row', alignItems: 'center', gap: 2, marginLeft: spacing.s2, minHeight: size.tap },
  regionText: { fontSize: 14, lineHeight: 20, color: colors.ink },
  iconBtn: { width: size.tap, height: size.tap, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  search: {
    marginHorizontal: spacing.s4,
    marginBottom: spacing.s3,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.surface2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s2,
    paddingHorizontal: spacing.s3,
  },
  below: { paddingBottom: spacing.s3 },
  side: { width: size.tap + spacing.s2, flexDirection: 'row' },
  sideRight: { justifyContent: 'flex-end' },
  title: { flex: 1, textAlign: 'center' },
});
