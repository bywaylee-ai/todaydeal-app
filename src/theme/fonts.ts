import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';
import {
  NotoSansKR_400Regular,
  NotoSansKR_500Medium,
  NotoSansKR_600SemiBold,
  NotoSansKR_700Bold,
  NotoSansKR_800ExtraBold,
} from '@expo-google-fonts/noto-sans-kr';
import { useFonts } from 'expo-font';

/**
 * 앱에서 쓰는 글꼴 전부. 이름은 design/theme.ts의 fontFamilies와 같아야 합니다.
 * 한국어는 Noto Sans KR, 영어·베트남어·러시아어는 Inter.
 */
export const fontAssets = {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  NotoSansKR_400Regular,
  NotoSansKR_500Medium,
  NotoSansKR_600SemiBold,
  NotoSansKR_700Bold,
  NotoSansKR_800ExtraBold,
};

/** 글꼴을 불러옵니다. [다 불러왔는지, 오류] 를 돌려줍니다. */
export function useAppFonts(): [boolean, Error | null] {
  return useFonts(fontAssets);
}
