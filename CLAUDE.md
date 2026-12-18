# CLAUDE.md — TodayDeal app

Context for Claude Code sessions working in this repository. This repo is **public**: never commit secrets (API keys, tokens, `.env` files, keystores, signing certificates, service account files).

## Product

TodayDeal is a used-goods marketplace for Vietnam (starting in Ho Chi Minh City), in four languages: Korean, Vietnamese, English and Russian. The web version at https://todaydeal.app runs on the TodayDeal WordPress plugin (0.10.0 at the time of writing). This repo is the native mobile app for the App Store and Google Play.

Related repo: `bywaylee-ai/todaydeal` holds the plugin source, but it is behind the version running on the site (v0.4.0 there). Confirm API details against the live API, not that repo alone.

## Stack (decided)

- Expo (React Native) with TypeScript.
- Backend: the existing plugin REST API at `https://todaydeal.app/wp-json/todaydeal/v1`.
  Route groups the plugin is understood to cover: auth (including Google login), listings, media upload, chat, appointments, favorites, keyword alerts, account deletion. Check exact routes and payloads at `/wp-json/todaydeal/v1` before building on them.
- Push notifications: Expo push service.
- Builds and store submission: EAS Build / EAS Submit.

## Server limits to respect

The server is small and REST responses are not cached:

- Stay well under ~2 requests per second per client; bursts get HTTP 429.
- Few PHP workers: avoid parallel request storms on app start.
- Cache on the client (e.g. a query cache), debounce search and filters, paginate lists, and back off on 429.

## Missing on the server before store review

These need plugin work (in `bywaylee-ai/todaydeal`) before the app can pass review:

- Push token registration and sending.
- Report user / report listing, and block user (required for user-generated content).
- Sign in with Apple (required on iOS when Google login is offered).
- A public privacy policy page (draft exists, not published yet).
- Real account deletion: the current delete only anonymizes the account and keeps listings and chats. Also a web page where users can request deletion (Google Play requires one).

## Design

Use `design/theme.ts` (and `design/tokens.json`, same values). Read `design/README.md` for rules. In short:

- White backgrounds; Vinted-like structure, SSENSE / Vestiaire Collective mood.
- Primary red `#D7263D` is the only accent: one filled primary button per screen, not used for text links.
- Gold `#F2B01E` only for good news; text on gold is black.
- Jade `#0B7A55` only for safe deals, manager checks and trust scores.
- Errors use `#A61B1B` as outline, icon and text only, never a filled red area.
- Cards have no border or shadow, only spacing. Photos 1:1, radius 8.
- Fonts: Noto Sans KR for Korean, Inter for the other languages.

Key flows for 1.0: home with filters, listing detail and making an offer, chat with a safe-deal appointment, 3-step selling, my page, and store-manager screens (included in 1.0).

## Rules

- All user-facing strings go through i18n with ko, vi, en and ru from the start. No hard-coded UI text.
- Prices are in Vietnamese dong; format per locale.
- Keep config that differs per environment in EAS secrets or local `.env` files that stay out of git.

## Still open

- Final logo and app icon (current ones are drafts).
- Dark mode (light theme only for now).
- Privacy policy details from the owner.
