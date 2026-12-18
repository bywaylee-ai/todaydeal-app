import { Heart, House, MessageCircle, User } from 'lucide-react-native';
import { Tabs } from 'expo-router/js-tabs';

import { Icon } from '@/components/Icon';
import { TabBar } from '@/components/TabBar';
import { useI18n } from '@/i18n';
import { colors } from '@/theme';

export default function TabsLayout() {
  const { t } = useI18n();
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} sellRouteName="sell" />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.bg } }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: t('tab.home'), tabBarIcon: ({ color }) => <Icon icon={House} color={String(color)} /> }}
      />
      <Tabs.Screen
        name="likes"
        options={{ title: t('tab.likes'), tabBarIcon: ({ color }) => <Icon icon={Heart} color={String(color)} /> }}
      />
      <Tabs.Screen name="sell" options={{ title: t('tab.sell') }} />
      <Tabs.Screen
        name="chat"
        options={{ title: t('tab.chat'), tabBarIcon: ({ color }) => <Icon icon={MessageCircle} color={String(color)} /> }}
      />
      <Tabs.Screen
        name="my"
        options={{ title: t('tab.my'), tabBarIcon: ({ color }) => <Icon icon={User} color={String(color)} /> }}
      />
    </Tabs>
  );
}
