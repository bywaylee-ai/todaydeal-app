import type { LucideIcon, LucideProps } from 'lucide-react-native';

import { colors, stroke } from '@/theme';

export type IconProps = Omit<LucideProps, 'ref'> & {
  /** lucide-react-native 아이콘. 예: import { Heart } from 'lucide-react-native' */
  icon: LucideIcon;
};

/**
 * 디자인 시스템 아이콘: 24px 격자, 1.5px 라인, 둥근 끝, 기본 색 ink.
 * lucide 아이콘을 바로 쓰지 말고 이 컴포넌트로 감싸 선 굵기를 맞춥니다.
 * 이모지는 OS마다 달라 보여서 아이콘 대신 쓰지 않습니다.
 */
export function Icon({ icon: LucideComponent, size = 24, color = colors.ink, strokeWidth = stroke.icon, ...rest }: IconProps) {
  return <LucideComponent size={size} color={color} strokeWidth={strokeWidth} {...rest} />;
}
