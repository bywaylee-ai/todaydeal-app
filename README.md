# TodayDeal 앱

TodayDeal 중고거래 서비스의 모바일 앱(iOS, Android)입니다.

- 기술: Expo (React Native), TypeScript
- 서버: todaydeal.app 워드프레스 플러그인의 REST API (`/wp-json/todaydeal/v1`)
- 디자인: `design/` 폴더의 테마(`theme.ts`, `tokens.json`)와 안내(`design/README.md`)

## 실행

```
npm install
npx expo start
```

Expo SDK 58, Expo Router(`src/app/`)를 씁니다. 타입 검사는 `npm run typecheck`.

## 폴더

- `src/app/`: 화면(Expo Router 경로)
- `src/components/`: 공통 컴포넌트(디자인 시스템)
- `src/theme/`: 테마와 글꼴(`design/theme.ts`를 다시 내보냄)
- `src/i18n/`: 화면 글자 사전(ko, vi, en, ru)
- `src/lib/`: 가격 표시 같은 도움 함수

## 상태

디자인 시스템을 적용하는 중입니다. 서버 API는 아직 연결하지 않았습니다.

## 관련 저장소

- `bywaylee-ai/todaydeal`: 워드프레스 플러그인(서버)
