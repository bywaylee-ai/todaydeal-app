import { ComingSoon } from '@/components/ComingSoon';
import { useI18n } from '@/i18n';

export default function Screen() {
  const { t } = useI18n();
  return <ComingSoon title={t('tab.likes')} />;
}
