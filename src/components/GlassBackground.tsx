import { BlurView } from 'expo-blur';
import { StyleSheet, View } from 'react-native';

import { blur, colors } from '@/theme';

/**
 * 반투명 바 바탕: expo-blur(tint light) 위에 흰색 80%(colors.glass).
 * 상단 바·하단 탭·하단 구매 바에만 씁니다. 부모 안을 꽉 채웁니다.
 * Android는 기본 blurMethod가 'none'이라 흐림 없이 흰색 80%만 보입니다.
 */
export function GlassBackground() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <BlurView intensity={blur.intensity} tint="light" style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.glass }]} />
    </View>
  );
}
