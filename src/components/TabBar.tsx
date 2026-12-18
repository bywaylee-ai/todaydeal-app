import { Plus } from 'lucide-react-native';
import { useContext } from 'react';
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { BottomTabBarHeightCallbackContext, type BottomTabBarProps } from 'expo-router/js-tabs';

import { useI18n } from '@/i18n';
import { colors, fontFor, radius, size, stroke } from '@/theme';

import { GlassBackground } from './GlassBackground';
import { Icon } from './Icon';

export type TabBarProps = BottomTabBarProps & {
  /** 가운데 빨강 원형 판매 버튼으로 그릴 경로 이름 */
  sellRouteName?: string;
  onSellPress?: () => void;
};

/**
 * 하단 탭 5개: 홈 · 찜 · 판매(+) · 채팅 · 마이.
 * 선택된 탭은 ink 굵게, 나머지는 ink-muted. 판매는 primary 원(48px)에 흰 +, 이름표 없음.
 * 바는 glass + blur, 위 1px line. 화면 위에 겹쳐 놓여 내용이 바 아래로 비칩니다.
 * 내용 아래쪽 여백은 useBottomTabBarHeight()로 맞춥니다.
 *
 * 쓰는 법: <Tabs tabBar={(props) => <TabBar {...props} />} />
 * 각 탭 아이콘은 Tabs.Screen options의 tabBarIcon, 이름은 title로 줍니다.
 */
export function TabBar({ state, descriptors, emitter, navigateToTab, insets, sellRouteName = 'sell', onSellPress }: TabBarProps) {
  const { lang } = useI18n();
  const reportHeight = useContext(BottomTabBarHeightCallbackContext);
  const onLayout = (e: LayoutChangeEvent) => reportHeight?.(e.nativeEvent.layout.height);

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom }]} onLayout={onLayout} accessibilityRole="tablist">
      <GlassBackground />
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const focused = index === state.index;
          const label = typeof options.title === 'string' ? options.title : route.name;

          const onPress = () => {
            const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigateToTab(route.key);
          };
          const onLongPress = () => emitter.emit({ type: 'tabLongPress', target: route.key });

          if (route.name === sellRouteName) {
            return (
              <Pressable
                key={route.key}
                accessibilityRole="button"
                accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
                onPress={onSellPress ?? onPress}
                style={styles.tab}
              >
                {({ pressed }) => (
                  <View style={[styles.sell, pressed && { backgroundColor: colors.primaryStrong }]}>
                    <Icon icon={Plus} size={26} color={colors.onPrimary} />
                  </View>
                )}
              </Pressable>
            );
          }

          const color = focused ? colors.ink : colors.inkMuted;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tab}
            >
              {options.tabBarIcon?.({ focused, color, size: 24 })}
              <Text
                numberOfLines={1}
                style={[styles.label, { color, fontFamily: fontFor(lang, focused ? 700 : 500) }]}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: stroke.hairline,
    borderTopColor: colors.line,
  },
  row: { height: size.tabbar, flexDirection: 'row' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  label: { fontSize: 11, lineHeight: 14 },
  sell: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -6,
  },
});
