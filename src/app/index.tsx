import { Bell, Heart, MapPin, Search, ShieldCheck } from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { useI18n } from '@/i18n';
import { formatPrice } from '@/lib/format';
import { colors, radius, spacing, type, typeScale, type TypeName } from '@/theme';

// 임시 첫 화면: 테마·글꼴·아이콘이 제대로 들어왔는지 확인하는 미리보기. 홈 화면이 생기면 바뀝니다.
const swatches = ['primary', 'accent', 'safe', 'reserved', 'error', 'ink', 'inkMuted', 'surface2', 'line'] as const;
const icons = [Heart, Bell, Search, MapPin, ShieldCheck];

export default function TokenPreview() {
  const { t, lang } = useI18n();
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={type('display', lang)}>
          Today<Text style={{ color: colors.primary }}>Deal</Text>
        </Text>
        <Text style={[type('title', lang), styles.section]}>{t('preview.colors')}</Text>
        <View style={styles.swatches}>
          {swatches.map((name) => (
            <View key={name} style={[styles.swatch, { backgroundColor: colors[name] }]} />
          ))}
        </View>
        <Text style={[type('title', lang), styles.section]}>{t('preview.type')}</Text>
        {(Object.keys(typeScale) as TypeName[]).map((name) => (
          <Text key={name} style={type(name, lang)} numberOfLines={1}>
            {name.startsWith('price') ? formatPrice(18500000, lang) : t('preview.sample')}
          </Text>
        ))}
        <Text style={[type('title', lang), styles.section]}>{t('preview.icons')}</Text>
        <View style={styles.swatches}>
          {icons.map((I, i) => (
            <Icon key={i} icon={I} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.s4, gap: spacing.s2 },
  section: { marginTop: spacing.s6 },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.s3 },
  swatch: { width: 40, height: 40, borderRadius: radius.md },
});
