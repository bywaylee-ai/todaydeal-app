import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useBottomTabBarHeight } from 'expo-router/js-tabs';

import { useI18n } from '@/i18n';
import { colors, spacing, type } from '@/theme';

import { TopBar } from './TopBar';

/** 아직 만들지 않은 탭 화면의 자리. 상단 바와 "준비 중" 한 줄. */
export function ComingSoon({ title }: { title: string }) {
  const { t, lang } = useI18n();
  const [top, setTop] = useState(0);
  const bottom = useBottomTabBarHeight();
  return (
    <View style={[styles.root, { paddingTop: top, paddingBottom: bottom }]}>
      <TopBar variant="sub" title={title} onHeightChange={setTop} />
      <View style={styles.center}>
        <Text style={[type('body', lang), { color: colors.inkMuted }]}>{t('common.comingSoon')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.s8 },
});
