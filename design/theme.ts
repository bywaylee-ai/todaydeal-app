// TodayDeal 디자인 시스템: Expo(React Native) 테마
// 디자인 시스템 페이지의 tokens.json과 같은 값입니다. 값을 바꿀 때는 두 곳을 함께 바꿔 주세요.
// 원칙: 강조색은 빨강 하나(primary), 금색은 좋은 소식에만, 초록(safe)은 안전거래·신뢰 표시에만.
// 오류(error)는 빨강보다 확실히 어두운 #A61B1B이고, 채운 면 없이 테두리·아이콘·글자로만 씁니다.

import { Platform } from 'react-native';

export const colors = {
  /** 앱 전체 배경. 목록·상세·채팅 모두 순백. 연회색 페이지 배경은 쓰지 않습니다. */
  bg: '#ffffff',
  /** 보조 면: 사진 여백, 검색창, 정보 패널, 채팅 상대 말풍선. 이 위의 글자는 ink 또는 ink-muted. */
  surface2: '#f7f7f8',
  /** 1px 구분선과 외곽선 버튼 테두리. 카드에는 테두리·그림자 대신 여백을 씁니다. */
  line: '#eaeaea',
  /** 본문 글자와 가격(굵게). bg와 surface-2 위에서 18:1 이상. 내 채팅 말풍선 채움, 키보드 포커스 링. */
  ink: '#111111',
  /** 보조 글자: 지역·시간·조회수, 설명 문구. bg 5.3:1, surface-2 5.0:1. */
  inkMuted: '#6b6b6b',
  /** 비활성 글자와 입력 안내 문구(placeholder)에만. 3.5:1이라 읽어야 하는 정보에는 쓰지 않습니다. */
  inkDisabled: '#8a8a8a',
  /** 반투명 상단 바·하단 탭·하단 구매 바의 흰색 80%. blur-bar와 함께 씁니다. */
  glass: '#ffffffcc',
  /** 거래완료 사진 위 어둡게 덮는 면, 사진 위 아이콘 버튼 바탕. 위 글자는 흰색. */
  scrim: '#11111199',
  /** TodayDeal 빨강, 유일한 포인트 색. 채움 주 버튼(화면당 하나), 가운데 판매 탭, 선택된 필터 테두리, 로고의 Deal. 흰 글자 5.0:1. 글자색으로는 쓰지 않습니다. */
  primary: '#d7263d',
  /** 주 버튼 눌림 상태, primary-soft 위의 빨강 글자(6.7:1). */
  primaryStrong: '#a3192c',
  /** 선택된 필터 알약 바탕, 새 알림 점 주변. 위 글자는 primary-strong. */
  primarySoft: '#fdecee',
  /** primary 채움 위 글자와 아이콘. */
  onPrimary: '#ffffff',
  /** 금색: 가격 인하·핫딜·별점처럼 눈에 띄워야 할 좋은 소식에만. 채움 위 글자는 on-accent(검정, 9.9:1). 흰 글자 금지. */
  accent: '#f2b01e',
  /** 흰 배경이나 accent-soft 위 금색 계열 글자(5.4:1 이상). */
  accentInk: '#8a5a00',
  /** 가격 인하 배지 바탕, 사진 대체 타일의 따뜻한 면. */
  accentSoft: '#fff4d9',
  /** accent 채움 위 글자. */
  onAccent: '#111111',
  /** 옥색: 안전거래·매니저 확인·신뢰 점수에만. 흰 글자 5.3:1. 경고처럼 보이지 않게 빨강 대신 씁니다. */
  safe: '#0b7a55',
  /** 안전거래 블록 바탕. 위 글자는 safe(4.7:1) 또는 ink. */
  safeSoft: '#e3f3eb',
  /** safe 채움 위 글자. */
  onSafe: '#ffffff',
  /** 예약중 상태 띠와 배지. 흰 글자 6.2:1. */
  reserved: '#2f5bc4',
  /** 예약중 배지의 옅은 바탕. 위 글자는 reserved. */
  reservedSoft: '#e8effd',
  /** reserved 채움 위 글자. */
  onReserved: '#ffffff',
  /** 오류 전용 진한 적갈색. 아이콘+글자+입력칸 테두리로만 쓰고 버튼처럼 채우지 않습니다. primary보다 훨씬 어두워 밝기로 구분됩니다(흰 배경 7.5:1). */
  error: '#a61b1b',
  /** 오류 안내 상자 바탕. 위 글자는 error(6.8:1). */
  errorSoft: '#fef1f1',
  /** 키보드 포커스 링 2px. 빨강을 쓰지 않아 오류·선택과 헷갈리지 않습니다. */
  focus: '#111111',
} as const;

export const spacing = {
  s1: 4,
  s2: 8,
  s3: 12,
  s4: 16,
  s5: 20,
  s6: 24,
  s8: 32,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 16,
  pill: 999,
} as const;

/**
 * 글꼴: React Native는 fontFamily에 대체 글꼴 목록을 받지 않으므로 언어별로 하나를 고릅니다.
 * 한국어는 Noto Sans KR, 영어·베트남어·러시아어는 Inter(베트남어 성조, 키릴 문자 포함).
 * 불러오기: @expo-google-fonts/inter, @expo-google-fonts/noto-sans-kr 의 useFonts (src/theme/fonts.ts).
 * 500은 필터 알약·탭 이름에 씁니다(디자인 시스템 bundle.css의 .td-pill, .td-tab).
 */
export type Lang = 'ko' | 'en' | 'vi' | 'ru';
export type Weight = 400 | 500 | 600 | 700 | 800;

export const fontFamilies = {
  inter: { 400: 'Inter_400Regular', 500: 'Inter_500Medium', 600: 'Inter_600SemiBold', 700: 'Inter_700Bold', 800: 'Inter_800ExtraBold' },
  notoKR: { 400: 'NotoSansKR_400Regular', 500: 'NotoSansKR_500Medium', 600: 'NotoSansKR_600SemiBold', 700: 'NotoSansKR_700Bold', 800: 'NotoSansKR_800ExtraBold' },
} as const;

export function fontFor(lang: Lang, weight: Weight): string {
  return lang === 'ko' ? fontFamilies.notoKR[weight] : fontFamilies.inter[weight];
}

const typeScale = {
  /** 온보딩·빈 화면 제목. */
  display: { fontSize: 28, lineHeight: 34, weight: 700 as Weight, letterSpacing: -0.56 },
  /** 상세 화면 상품명, 화면 큰 제목. */
  titleLg: { fontSize: 22, lineHeight: 28, weight: 700 as Weight, letterSpacing: -0.22 },
  /** 상세 화면 가격. 항상 ink, 굵게. */
  priceLg: { fontSize: 24, lineHeight: 30, weight: 800 as Weight, letterSpacing: -0.24 },
  /** 상단 바 제목, 섹션 제목. */
  title: { fontSize: 17, lineHeight: 24, weight: 700 as Weight },
  /** 목록 카드 가격. */
  price: { fontSize: 16, lineHeight: 22, weight: 700 as Weight },
  /** 본문, 설명, 채팅. */
  body: { fontSize: 15, lineHeight: 22, weight: 400 as Weight },
  /** 목록 항목 이름, 버튼 글자. */
  bodyStrong: { fontSize: 15, lineHeight: 22, weight: 600 as Weight },
  /** 목록 카드 제목, 최대 2줄. */
  cardTitle: { fontSize: 14, lineHeight: 20, weight: 400 as Weight },
  /** 지역·시간 같은 보조 정보, ink-muted. */
  caption: { fontSize: 13, lineHeight: 18, weight: 400 as Weight },
  /** 배지, 탭 이름, 사진 위 띠. */
  micro: { fontSize: 11, lineHeight: 14, weight: 600 as Weight },
} as const;

export type TypeName = keyof typeof typeScale;

/** 글자 스타일을 Text의 style로 바로 쓸 수 있게 만듭니다. 예: <Text style={type('price', lang)}> */
export function type(name: TypeName, lang: Lang = 'ko') {
  const s = typeScale[name] as { fontSize: number; lineHeight: number; weight: Weight; letterSpacing?: number };
  return {
    fontFamily: fontFor(lang, s.weight),
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    letterSpacing: s.letterSpacing ?? 0,
    color: colors.ink,
  };
}
export { typeScale };

/** 선 굵기: 구분선 1, 아이콘 1.5(lucide-react-native strokeWidth), 포커스 테두리 2 */
export const stroke = { hairline: 1, icon: 1.5, focus: 2 } as const;

/** 크기: 누르는 영역 최소 44, 버튼 높이 48, 필터 알약 34, 하단 탭 56, 상단 바 52 */
export const size = { tap: 44, button: 48, pill: 34, tabbar: 56, topbar: 52 } as const;

/** 반투명 상단 바·하단 탭: expo-blur의 <BlurView intensity={blur.intensity} tint="light"> 위에 colors.glass */
export const blur = { cssPx: 20, intensity: 60 } as const;

/** 그림자는 아래에서 올라오는 시트에만 씁니다. 카드에는 그림자·테두리를 넣지 않습니다. */
export const shadow = {
  sheet: Platform.select({
    ios: { shadowColor: '#111111', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: -8 } },
    android: { elevation: 12 },
    default: {},
  }),
} as const;

/** 사진 비율: 목록 카드와 상세 화면 모두 1:1 고정 */
export const photo = { aspectRatio: 1, radius: radius.md } as const;

/** 거래 상태별 표시. 예약중은 파랑 띠, 판매완료는 어둡게 덮고 회색 띠. */
export const dealStatus = {
  reserved: { band: colors.reserved, text: colors.onReserved, label: { ko: '예약중', en: 'Reserved', vi: 'Đã đặt', ru: 'Забронировано' } },
  sold: { band: colors.ink, text: colors.bg, overlay: colors.scrim, label: { ko: '판매완료', en: 'Sold', vi: 'Đã bán', ru: 'Продано' } },
} as const;

export const theme = { colors, spacing, radius, typeScale, type, stroke, size, blur, shadow, photo, dealStatus, fontFor } as const;
export type Theme = typeof theme;
export default theme;
