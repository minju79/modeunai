"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { listings as defaultListings, scoreListing, type Listing } from "@/lib/listings";
import { PropertyCard } from "./PropertyCard";

const storageKey = "모든AI부동산_매물_임시저장";

const baselineProfile = {
  dong: "치평동",
  type: "아파트" as const,
  pyeong: 30,
  rooms: 3,
  builtYear: 2017,
};

const initialNewListing: Omit<Listing, "id"> = {
  title: "",
  type: "아파트",
  dong: "치평동",
  pyeong: 30,
  rooms: 3,
  bathrooms: 1,
  floor: "5/15",
  builtYear: 2020,
  priceManwon: 0,
  monthlyRentManwon: 0,
  depositManwon: 0,
  dealType: "매매",
  tags: ["치평동"],
  summary: "",
};

export function ListingsSection() {
  const [listings, setListings] = useState<Listing[]>(defaultListings);
  const [isAdding, setIsAdding] = useState(false);
  const [newListing, setNewListing] = useState(initialNewListing);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Listing[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setListings(parsed);
        }
      } catch {
        setListings(defaultListings);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(listings));
  }, [listings]);

  const ranked = useMemo(
    () => [...listings].sort((a, b) => scoreListing(baselineProfile, b) - scoreListing(baselineProfile, a)),
    [listings]
  );

  function resetForm() {
    setNewListing(initialNewListing);
  }

  function handleAddListing(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const id = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : String(Date.now());

    const listing: Listing = {
      id,
      ...newListing,
      priceManwon: newListing.dealType === "매매" ? newListing.priceManwon : 0,
      depositManwon: newListing.dealType !== "매매" ? newListing.depositManwon : undefined,
      monthlyRentManwon: newListing.dealType === "월세" ? newListing.monthlyRentManwon : undefined,
    };

    setListings((current) => [listing, ...current]);
    setIsAdding(false);
    resetForm();
  }

  function handleDeleteListing(id: string) {
    setListings((current) => current.filter((item) => item.id !== id));
  }

  const previewListing: Listing = {
    id: "preview-listing",
    ...newListing,
    priceManwon: newListing.dealType === "매매" ? newListing.priceManwon : 0,
    depositManwon: newListing.dealType !== "매매" ? newListing.depositManwon : undefined,
    monthlyRentManwon: newListing.dealType === "월세" ? newListing.monthlyRentManwon : undefined,
  };

  return (
    <section id="listings" className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.2em] text-gold">보유 매물</p>
            <h2 className="mt-3 font-display text-3xl text-foreground md:text-4xl">
              치평동 중심 아파트·상가 매물
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
              치평동 중심 매물 정보를 우선으로 노출합니다. 개인화 추천은 위 AI 시세추정에서 받아보세요.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#estimate"
              className="rounded-full border border-surface-border px-5 py-2.5 text-sm text-foreground transition-colors hover:border-gold-dim hover:text-gold-bright"
            >
              내 조건으로 AI 매칭 받기 →
            </a>
            <button
              type="button"
              onClick={() => setIsAdding((current) => !current)}
              className="rounded-full border border-surface-border bg-background px-5 py-2.5 text-sm text-foreground transition-colors hover:border-gold-dim hover:text-gold-bright"
            >
              {isAdding ? "추가 폼 닫기" : "새 매물 추가"}
            </button>
          </div>
        </div>

        {isAdding && (
          <form onSubmit={handleAddListing} className="mb-8 space-y-4 rounded-3xl border border-gold/20 bg-surface/50 p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm text-foreground-muted">
                제목
                <input
                  value={newListing.title}
                  onChange={(e) => setNewListing((current) => ({ ...current, title: e.target.value }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
              <label className="block text-sm text-foreground-muted">
                지역(동)
                <input
                  value={newListing.dong}
                  onChange={(e) => setNewListing((current) => ({ ...current, dong: e.target.value }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="block text-sm text-foreground-muted">
                매물 종류
                <select
                  value={newListing.type}
                  onChange={(e) => setNewListing((current) => ({ ...current, type: e.target.value as Listing["type"] }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                >
                  <option value="아파트">아파트</option>
                  <option value="오피스텔">오피스텔</option>
                  <option value="단독주택">단독주택</option>
                  <option value="상가">상가</option>
                </select>
              </label>
              <label className="block text-sm text-foreground-muted">
                거래 유형
                <select
                  value={newListing.dealType}
                  onChange={(e) => setNewListing((current) => ({ ...current, dealType: e.target.value as Listing["dealType"] }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                >
                  <option value="매매">매매</option>
                  <option value="전세">전세</option>
                  <option value="월세">월세</option>
                </select>
              </label>
              <label className="block text-sm text-foreground-muted">
                평수
                <input
                  type="number"
                  min={1}
                  value={newListing.pyeong}
                  onChange={(e) => setNewListing((current) => ({ ...current, pyeong: Number(e.target.value) }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="block text-sm text-foreground-muted">
                방 수
                <input
                  type="number"
                  min={0}
                  value={newListing.rooms}
                  onChange={(e) => setNewListing((current) => ({ ...current, rooms: Number(e.target.value) }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
              <label className="block text-sm text-foreground-muted">
                욕실 수
                <input
                  type="number"
                  min={1}
                  value={newListing.bathrooms}
                  onChange={(e) => setNewListing((current) => ({ ...current, bathrooms: Number(e.target.value) }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
              <label className="block text-sm text-foreground-muted">
                층 정보
                <input
                  value={newListing.floor}
                  onChange={(e) => setNewListing((current) => ({ ...current, floor: e.target.value }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="block text-sm text-foreground-muted">
                건축연도
                <input
                  type="number"
                  min={1980}
                  max={2026}
                  value={newListing.builtYear}
                  onChange={(e) => setNewListing((current) => ({ ...current, builtYear: Number(e.target.value) }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
              <label className="block text-sm text-foreground-muted">
                매매가(만원)
                <input
                  type="number"
                  min={0}
                  value={newListing.priceManwon}
                  onChange={(e) => setNewListing((current) => ({ ...current, priceManwon: Number(e.target.value) }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </label>
              <label className="block text-sm text-foreground-muted">
                보증금(만원)
                <input
                  type="number"
                  min={0}
                  value={newListing.depositManwon}
                  onChange={(e) => setNewListing((current) => ({ ...current, depositManwon: Number(e.target.value) }))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </label>
            </div>

            <label className="block text-sm text-foreground-muted">
              월세(만원, 선택)
              <input
                type="number"
                min={0}
                value={newListing.monthlyRentManwon}
                onChange={(e) => setNewListing((current) => ({ ...current, monthlyRentManwon: Number(e.target.value) }))}
                className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </label>

            <label className="block text-sm text-foreground-muted">
              태그 (쉼표로 구분)
              <input
                value={newListing.tags.join(", ")}
                onChange={(e) => setNewListing((current) => ({ ...current, tags: e.target.value.split(",").map((tag) => tag.trim()).filter(Boolean) }))}
                className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </label>

            <label className="block text-sm text-foreground-muted">
              요약 설명
              <textarea
                value={newListing.summary}
                onChange={(e) => setNewListing((current) => ({ ...current, summary: e.target.value }))}
                className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                rows={3}
                required
              />
            </label>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-background transition hover:bg-gold-bright"
              >
                매물 추가하기
              </button>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setIsAdding(false);
                }}
                className="rounded-full border border-surface-border px-5 py-2.5 text-sm text-foreground transition hover:border-gold-dim hover:text-gold-bright"
              >
                취소
              </button>
            </div>
          </form>

          <div className="rounded-3xl border border-surface-border bg-background/50 p-5">
            <p className="text-sm font-medium text-foreground">미리보기</p>
            <p className="mt-2 text-xs text-foreground-muted">입력한 매물 내용이 어떻게 보일지 미리 확인하세요.</p>
            <div className="mt-4">
              <PropertyCard listing={previewListing} />
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ranked.map((listing) => (
            <PropertyCard
              key={listing.id}
              listing={listing}
              matchScore={scoreListing(baselineProfile, listing)}
              onDelete={() => handleDeleteListing(listing.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
