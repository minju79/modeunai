export type Listing = {
  id: string;
  title: string;
  type: "아파트" | "오피스텔" | "단독주택" | "상가";
  dong: string;
  pyeong: number;
  rooms: number;
  bathrooms: number;
  floor: string;
  builtYear: number;
  priceManwon: number;
  monthlyRentManwon?: number;
  depositManwon?: number;
  dealType: "매매" | "전세" | "월세";
  tags: string[];
  summary: string;
};

// Sample placeholder listings for 광주광역시 서구 일대. Replace with real listing
// data before going live — these exist so the AI estimate/recommendation
// features have something concrete to reason over.
export const listings: Listing[] = [
  {
    id: "l1",
    title: "상무자이 리버뷰",
    type: "아파트",
    dong: "치평동",
    pyeong: 34,
    rooms: 3,
    bathrooms: 2,
    floor: "12/20",
    builtYear: 2019,
    priceManwon: 48000,
    dealType: "매매",
    tags: ["치평동 중심", "상무중앙로 인접", "영산강 조망", "주차 2대"],
    summary: "치평동 중심가에 위치한 34평형 아파트, 상무중앙로 접근성이 우수합니다.",
  },
  {
    id: "l2",
    title: "치평동 센트럴 아파트",
    type: "아파트",
    dong: "치평동",
    pyeong: 28,
    rooms: 3,
    bathrooms: 2,
    floor: "5/18",
    builtYear: 2021,
    priceManwon: 44000,
    dealType: "매매",
    tags: ["치평동 중심", "신축급", "학원가 인접", "중층"],
    summary: "상무중앙로 7 인근에 위치한 신축급 28평형 아파트, 실수요자 추천 매물.",
  },
  {
    id: "l3",
    title: "상무중앙로 7 상가",
    type: "상가",
    dong: "치평동",
    pyeong: 22,
    rooms: 0,
    bathrooms: 1,
    floor: "1/10",
    builtYear: 2016,
    priceManwon: 0,
    depositManwon: 5000,
    monthlyRentManwon: 180,
    dealType: "월세",
    tags: ["1층 코너", "유동인구 多", "상무중앙로 7"],
    summary: "상무중앙로 7 바로 앞 1층 상가, 카페·소매점 등 다목적 업종에 적합합니다.",
  },
  {
    id: "l4",
    title: "치평동 메트로 상가",
    type: "상가",
    dong: "치평동",
    pyeong: 18,
    rooms: 0,
    bathrooms: 1,
    floor: "2/10",
    builtYear: 2018,
    priceManwon: 0,
    depositManwon: 4500,
    monthlyRentManwon: 160,
    dealType: "월세",
    tags: ["상무지구 상가", "2층 매장", "주차 접근성", "업무시설 인접"],
    summary: "치평동 중심 업무지구 인근 2층 상가, 사무실형 매장으로 활용하기 좋습니다.",
  },
  {
    id: "l5",
    title: "치평동 센트럴 뷰",
    type: "아파트",
    dong: "치평동",
    pyeong: 30,
    rooms: 3,
    bathrooms: 2,
    floor: "8/20",
    builtYear: 2017,
    priceManwon: 46000,
    dealType: "매매",
    tags: ["중앙로 뷰", "학군 인접", "중대형", "수요자 인기"],
    summary: "치평동 중심가 30평형 아파트, 실거주와 투자 모두 고려할 수 있는 매물입니다.",
  },
  {
    id: "l6",
    title: "상무센트럴 잔여 매물",
    type: "아파트",
    dong: "치평동",
    pyeong: 24,
    rooms: 2,
    bathrooms: 1,
    floor: "10/15",
    builtYear: 2015,
    priceManwon: 38000,
    dealType: "매매",
    tags: ["치평동", "중층", "가성비", "교통 편리"],
    summary: "치평동 주요 도로 접근성이 좋은 24평형 아파트, 실수요자에게 적합합니다.",
  },
];

export type EstimateInput = {
  dong: string;
  type: Listing["type"];
  pyeong: number;
  rooms: number;
  builtYear: number;
  budgetManwon?: number;
};

/** Deterministic similarity score (0-100) between a desired profile and a listing. */
export function scoreListing(input: EstimateInput, listing: Listing): number {
  let score = 0;

  if (listing.type === input.type) score += 30;

  const pyeongDiff = Math.abs(listing.pyeong - input.pyeong);
  score += Math.max(0, 25 - pyeongDiff * 1.5);

  const roomDiff = Math.abs(listing.rooms - input.rooms);
  score += Math.max(0, 15 - roomDiff * 5);

  if (listing.dong === input.dong) score += 15;

  const ageDiff = Math.abs(listing.builtYear - input.builtYear);
  score += Math.max(0, 10 - ageDiff * 0.5);

  if (input.budgetManwon && listing.priceManwon) {
    const priceDiff = Math.abs(listing.priceManwon - input.budgetManwon);
    const tolerance = input.budgetManwon * 0.15;
    score += priceDiff <= tolerance ? 5 : Math.max(0, 5 - priceDiff / 10000);
  }

  return Math.round(Math.max(0, Math.min(100, score)));
}

export function topMatches(input: EstimateInput, count = 3): Listing[] {
  return [...listings]
    .sort((a, b) => scoreListing(input, b) - scoreListing(input, a))
    .slice(0, count);
}
