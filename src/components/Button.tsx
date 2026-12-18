import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { useI18n } from '@/i18n';
import { colors, radius, size, spacing, stroke, type } from '@/theme';

import { Icon } from './Icon';

export type ButtonVariant = 'primary' | 'secondary' | 'safe' | 'quiet' | 'text';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  /** 버튼 글자. 동사로 씁니다: "채팅하기", "등록하기". */
  label: string;
  /**
   * primary: 빨강 채움, 화면이 하려는 일 하나(화면당 하나만).
   * secondary: 검정 1px 외곽선, 두 번째 행동.
   * safe: 옥색 채움, 안전거래처럼 매니저가 끼는 행동에만.
   * quiet: surface-2 채움, 목록 안의 작은 행동.
   * text: ink 밑줄 글자. 링크와 인라인 행동(빨강 글자 금지).
   */
  variant?: ButtonVariant;
  /** md 48px(기본), sm 36px */
  size?: 'md' | 'sm';
  icon?: LucideIcon;
  /** 가로 꽉 채우기 */
  block?: boolean;
  style?: StyleProp<ViewStyle>;
};

const fill: Record<ButtonVariant, { bg: string; pressed: string; fg: string; border?: string }> = {
  primary: { bg: colors.primary, pressed: colors.primaryStrong, fg: colors.onPrimary },
  secondary: { bg: colors.bg, pressed: colors.surface2, fg: colors.ink, border: colors.ink },
  safe: { bg: colors.safe, pressed: colors.safe, fg: colors.onSafe },
  quiet: { bg: colors.surface2, pressed: colors.line, fg: colors.ink },
  text: { bg: 'transparent', pressed: colors.surface2, fg: colors.ink },
};

export function Button({ label, variant = 'primary', size: sz = 'md', icon, block, disabled, style, ...rest }: ButtonProps) {
  const { lang } = useI18n();
  const f = fill[variant];
  const fg = disabled ? colors.inkDisabled : f.fg;
  const isText = variant === 'text';

  return (
    <Pressable
      accessibilityRole={isText ? 'link' : 'button'}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        sz === 'sm' ? styles.sm : styles.md,
        isText && styles.text,
        block && styles.block,
        {
          backgroundColor: disabled && !isText ? colors.surface2 : pressed ? f.pressed : f.bg,
          borderColor: disabled ? 'transparent' : (f.border ?? 'transparent'),
        },
        pressed && variant === 'safe' && styles.pressedDim,
        style,
      ]}
      {...rest}
    >
      <View style={styles.row}>
        {icon ? <Icon icon={icon} size={sz === 'sm' ? 18 : 20} color={fg} /> : null}
        <Text
          numberOfLines={1}
          style={[
            type('bodyStrong', lang),
            sz === 'sm' && styles.smLabel,
            { color: fg },
            isText && styles.underline,
          ]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    borderWidth: stroke.hairline,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  md: { height: size.button, paddingHorizontal: spacing.s5 },
  sm: { height: 36, paddingHorizontal: spacing.s3 },
  text: { height: size.tap, paddingHorizontal: spacing.s2 },
  block: { alignSelf: 'stretch' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.s2 },
  smLabel: { fontSize: 14, lineHeight: 20 },
  underline: { textDecorationLine: 'underline' },
  pressedDim: { opacity: 0.85 },
});
