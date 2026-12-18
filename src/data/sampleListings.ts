import { Bike, Laptop, Refrigerator, Smartphone, Trophy, type LucideIcon } from 'lucide-react-native';

import type { BadgeKind } from '@/components/Badge';
import type { DealState } from '@/components/ListingCard';

// 임시 목록 데이터. 서버 API(/wp-json/todaydeal/v1)를 붙이면 지웁니다.
// 제목·지역은 사용자가 올린 값이라 번역하지 않습니다.
export type SampleListing = {
  id: string;
  title: string;
  price: number;
  region: string;
  postedAt: Date;
  likes: number;
  state: DealState;
  badges: BadgeKind[];
  safe: boolean;
  icon: LucideIcon;
};

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000);

export const sampleListings: SampleListing[] = [
  { id: '1', title: '아이폰 14 Pro 256GB 딥퍼플', price: 18_500_000, region: '나짱', postedAt: ago(10), likes: 12, state: 'active', badges: ['safe'], safe: true, icon: Smartphone },
  { id: '2', title: '맥북 프로 14 M1 Pro 16GB 512GB', price: 28_000_000, region: '호치민 1군', postedAt: ago(60), likes: 8, state: 'active', badges: [], safe: false, icon: Laptop },
  { id: '3', title: '핑 G425 드라이버 10.5° 헤드커버 포함', price: 7_500_000, region: '나짱', postedAt: ago(180), likes: 5, state: 'reserved', badges: [], safe: false, icon: Trophy },
  { id: '4', title: '혼다 비전 110cc 2022년식', price: 23_000_000, region: '나짱', postedAt: ago(60 * 26), likes: 21, state: 'active', badges: ['safe'], safe: true, icon: Bike },
  { id: '5', title: '삼성 냉장고 300L 2도어', price: 6_500_000, region: '다낭', postedAt: ago(60 * 50), likes: 3, state: 'active', badges: ['priceDrop'], safe: false, icon: Refrigerator },
  { id: '6', title: '자이언트 Escape 3 하이브리드 자전거', price: 5_800_000, region: '하노이', postedAt: ago(60 * 74), likes: 0, state: 'sold', badges: [], safe: false, icon: Bike },
];
