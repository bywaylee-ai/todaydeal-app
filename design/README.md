# TodayDeal 디자인 테마 (Expo용)

디자인 시스템 페이지 "TodayDeal 디자인 시스템"과 같은 값을 Expo(React Native) 앱에서 바로 쓰도록 옮긴 파일입니다.

- `theme.ts`: 색, 간격, 모서리, 글자 스타일, 선 굵기, 크기, 반투명 바, 그림자, 거래 상태 표시
- `tokens.json`: 같은 값을 순수 JSON으로. 다른 도구(웹, 관리자 화면)에서 읽을 때 씁니다.

## 앱에서 가져오기

앱 코드는 `@/theme`에서 가져옵니다(`src/theme/index.ts`가 이 파일을 다시 내보냅니다).

## 글꼴 불러오기

`src/theme/fonts.ts`의 `useAppFonts()`가 Inter와 Noto Sans KR의 400·500·600·700·800을 불러오고, `src/app/_layout.tsx`가 다 불러올 때까지 시작 화면을 유지합니다. 500은 필터 알약과 탭 이름에 씁니다.

한국어 화면은 Noto Sans KR, 영어·베트남어·러시아어 화면은 Inter를 씁니다. `type('price', lang)`이 언어에 맞는 글꼴을 골라 줍니다.

## 쓰는 예

```tsx
import { colors, radius, type } from '@/theme';
import { Icon } from '@/components/Icon';
import { Heart } from 'lucide-react-native';

<Text style={type('price', lang)}>18,500,000₫</Text>
<Icon icon={Heart} size={22} /> {/* 선 굵기 1.5, 색 ink가 기본 */}
<Pressable style={{ height: 48, borderRadius: radius.md, backgroundColor: colors.primary }} />
```

## 지킬 것

- 강조색은 빨강(`primary`) 하나. 채움 주 버튼은 화면에 하나만.
- 오류는 `error`(#A61B1B) 테두리·아이콘·글자로만 표시. 빨강 채움으로 오류를 표시하지 않습니다.
- 입력 중·포커스 테두리와 링크는 검정(`ink`). 빨강 글자 링크는 쓰지 않습니다.
- 초록(`safe`)은 안전거래·매니저 확인·신뢰 점수에만.
- 금색(`accent`) 위 글자는 검정. 흰 글자를 올리지 않습니다.
- 카드에는 테두리·그림자 없이 여백만. 사진은 1:1, 모서리 8.
- 상단 바·하단 탭은 `expo-blur`의 BlurView(tint "light") 위에 `colors.glass`.

## 아직 정하지 않은 것

- 다크 모드: 지금은 밝은 화면 한 가지뿐입니다.
- 로고와 앱 아이콘은 시안입니다.
