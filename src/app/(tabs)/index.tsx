import { Bell, MapPin, ShieldCheck } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useBottomTabBarHeight } from 'expo-router/js-tabs';

import { FilterPill } from '@/components/FilterPill';
import { ListingCard } from '@/components/ListingCard';
import { TopBar } from '@/components/TopBar';
import { sampleListings, type SampleListing } from '@/data/sampleListings';
import { useI18n } from '@/i18n';
import { colors, spacing, type } from '@/theme';

// 홈: 반투명 상단 바(로고 · 지역 · 알림 · 검색창 · 알약 필터) 아래 2열 순백 그리드.
// 지금은 임시 데이터입니다. 서버 목록 API를 붙일 때 페이지 나누기와 캐시를 함께 넣습니다.
export default function HomeScreen() {
  const { t, lang } = useI18n();
  const [topBarHeight, setTopBarHeight] = useState(0);
  const tabBarHeight = useBottomTabBarHeight();
  const { width } = useWindowDimensions();
  // 2열: 화면 좌우 여백 16, 가로 간격 12. 홀수 마지막 칸도 같은 너비로.
  const cellWidth = (width - spacing.s4 * 2 - spacing.s3) / 2;
  const [region] = useState('나짱');
  const [safeOnly, setSafeOnly] = useState(false);

  const listings = useMemo(() => (safeOnly ? sampleListings.filter((l) => l.safe) : sampleListings), [safeOnly]);

  return (
    <View style={styles.root}>
      <FlatList<SampleListing>
        data={listings}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={[styles.grid, { paddingTop: topBarHeight + spacing.s3, paddingBottom: tabBarHeight + spacing.s6 }]}
        scrollIndicatorInsets={{ top: topBarHeight, bottom: tabBarHeight }}
        ListHeaderComponent={
          <View style={styles.summary}>
            <Text style={[type('caption', lang), { color: colors.inkMuted }]}>
              {t('home.nearbyCount', { region, count: 128 })}
            </Text>
            <FilterPill variant="alert" icon={Bell} label={t('home.alertMe')} />
          </View>
        }
        renderItem={({ item }) => (
          <View style={{ width: cellWidth }}>
            <ListingCard
              title={item.title}
              price={item.price}
              region={item.region}
              postedAt={item.postedAt}
              likes={item.likes}
              state={item.state}
              badges={item.badges}
              placeholderIcon={item.icon}
            />
          </View>
        )}
      />

      <TopBar variant="home" region={region} onHeightChange={setTopBarHeight}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
          <FilterPill icon={MapPin} label={region} selected chevron />
          <FilterPill
            icon={ShieldCheck}
            tone="safe"
            label={t('filter.safe')}
            selected={safeOnly}
            onPress={() => setSafeOnly((v) => !v)}
          />
          <FilterPill label={t('filter.category')} chevron />
          <FilterPill label={t('filter.price')} chevron />
        </ScrollView>
      </TopBar>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  grid: { paddingHorizontal: spacing.s4, rowGap: spacing.s5 },
  gridRow: { columnGap: spacing.s3 },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.s2,
  },
  pills: { paddingHorizontal: spacing.s4, gap: spacing.s2 },
});
