# TodayDeal 디자인 테마 (Expo용)

디자인 시스템 페이지 "TodayDeal 디자인 시스템"과 같은 값을 Expo(React Native) 앱에서 바로 쓰도록 옮긴 파일입니다.

- `theme.ts`: 색, 간격, 모서리, 글자 스타일, 선 굵기, 크기, 반투명 바, 그림자, 거래 상태 표시
- `tokens.json`: 같은 값을 순수 JSON으로. 다른 도구(웹, 관리자 화면)에서 읽을 때 씁니다.

## 설치

```
npx expo install expo-font expo-blur react-native-svg
npm install @expo-google-fonts/inter @expo-google-fonts/noto-sans-kr lucide-react-native
```

## 글꼴 불러오기

```tsx
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold } from '@expo-google-fonts/inter';
import { NotoSansKR_400Regular, NotoSansKR_600SemiBold, NotoSansKR_700Bold, NotoSansKR_800ExtraBold } from '@expo-google-fonts/noto-sans-kr';

const [loaded] = useFonts({
  Inter_400Regular, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold,
  NotoSansKR_400Regular, NotoSansKR_600SemiBold, NotoSansKR_700Bold, NotoSansKR_800ExtraBold,
});
```

한국어 화면은 Noto Sans KR, 영어·베트남어·러시아어 화면은 Inter를 씁니다. `type('price', lang)`이 언어에 맞는 글꼴을 골라 줍니다.

## 쓰는 예

```tsx
import { colors, spacing, radius, type, stroke } from './theme';
import { Heart } from 'lucide-react-native';

<Text style={type('price', lang)}>18,500,000₫</Text>
<Heart size={22} color={colors.ink} strokeWidth={stroke.icon} />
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
- Noto Sans KR의 600·800 굵기 이름은 설치한 패키지 버전에서 한 번 확인해 주세요.
