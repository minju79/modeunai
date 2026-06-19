"use client";

import { useState, type FormEvent } from "react";
import type { Listing } from "@/lib/listings";
import { AiSeal } from "./AiSeal";

type EstimateResult = {
  estimateLowManwon: number;
  estimateHighManwon: number;
  reasoning: string[];
  recommendations: { listing: Listing; matchScore: number; reason: string }[];
};

const dongOptions = ["치평동", "유덕동", "풍암동", "광천동", "기타"];
const typeOptions: Listing["type"][] = ["아파트", "오피스텔", "단독주택", "상가"];

function formatManwon(value: number) {
  if (value >= 10000) {
    const eok = Math.floor(value / 10000);
    const rest = value % 10000;
    return rest === 0 ? `${eok}억원` : `${eok}억 ${rest.toLocaleString()}만원`;
  }
  return `${value.toLocaleString()}만원`;
}

export function PriceEstimateSection() {
  const [dong, setDong] = useState(dongOptions[0]);
  const [type, setType] = useState<Listing["type"]>("아파트");
  const [pyeong, setPyeong] = useState(30);
  const [rooms, setRooms] = useState(3);
  const [builtYear, setBuiltYear] = useState(2015);
  const [budget, setBudget] = useState<number | "">("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EstimateResult | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dong,
          type,
          pyeong,
          rooms,
          builtYear,
          budgetManwon: budget === "" ? undefined : budget,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "추정에 실패했습니다. 잠시 후 다시 시도해주세요.");
      }

      const data: EstimateResult = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="estimate" className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs tracking-[0.2em] text-gold">AI 시세 추정</p>
          <h2 className="mt-3 font-display text-3xl text-foreground md:text-4xl">
            조건을 입력하면 AI가 시세를 짚어드립니다
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
            보유한 매물 정보를 입력하면 Claude AI가 인근 거래 사례를 바탕으로 추정가와 근거를
            제시합니다. 법적 효력이 있는 감정평가가 아닌 참고용 추정치입니다.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-[0.95fr_1.05fr]">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-surface-border bg-surface/50 p-7"
          >
            <div className="grid grid-cols-2 gap-4">
              <label className="block text-sm text-foreground-muted">
                지역(동)
                <select
                  value={dong}
                  onChange={(e) => setDong(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                >
                  {dongOptions.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm text-foreground-muted">
                매물 종류
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as Listing["type"])}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                >
                  {typeOptions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <label className="block text-sm text-foreground-muted">
                평수
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={pyeong}
                  onChange={(e) => setPyeong(Number(e.target.value))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
              <label className="block text-sm text-foreground-muted">
                방 개수
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={rooms}
                  onChange={(e) => setRooms(Number(e.target.value))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
              <label className="block text-sm text-foreground-muted">
                건축연도
                <input
                  type="number"
                  min={1980}
                  max={2026}
                  value={builtYear}
                  onChange={(e) => setBuiltYear(Number(e.target.value))}
                  className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </label>
            </div>

            <label className="block text-sm text-foreground-muted">
              희망 예산(만원, 선택)
              <input
                type="number"
                min={0}
                placeholder="예: 45000"
                value={budget}
                onChange={(e) => setBudget(e.target.value === "" ? "" : Number(e.target.value))}
                className="mt-2 w-full rounded-lg border border-surface-border bg-background px-3 py-2.5 text-foreground placeholder:text-foreground-muted/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-gold py-3 text-sm font-medium text-background transition-colors hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "AI 분석 중..." : "AI 시세 추정 받기"}
            </button>

            {error && <p className="text-sm text-destructive">{error}</p>}
          </form>

          <div className="rounded-2xl border border-surface-border bg-surface/30 p-7">
            {!result && !loading && (
              <div className="flex h-full flex-col items-center justify-center gap-4 py-12 text-center text-foreground-muted">
                <AiSeal size={88} label="대기 중" />
                <p className="text-sm">조건을 입력하고 추정을 요청하면 결과가 이곳에 표시됩니다.</p>
              </div>
            )}

            {loading && (
              <div className="flex h-full flex-col items-center justify-center gap-4 py-12 text-center text-foreground-muted">
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold-dim border-t-gold-bright" />
                <p className="text-sm">AI가 인근 거래 사례를 분석하고 있습니다...</p>
              </div>
            )}

            {result && (
              <div className="space-y-7">
                <div className="flex items-center gap-5 border-b border-surface-border pb-6">
                  <AiSeal size={72} label="추정 완료" />
                  <div>
                    <p className="text-xs tracking-widest text-foreground-muted">AI 추정가</p>
                    <p className="font-data mt-1 text-2xl text-gold-bright">
                      {formatManwon(result.estimateLowManwon)} ~ {formatManwon(result.estimateHighManwon)}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs tracking-widest text-foreground-muted">추정 근거</p>
                  <ul className="space-y-2">
                    {result.reasoning.map((line, i) => (
                      <li key={i} className="flex gap-2 text-sm text-foreground-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                {result.recommendations.length > 0 && (
                  <div>
                    <p className="mb-3 text-xs tracking-widest text-foreground-muted">AI 추천 매물</p>
                    <div className="space-y-3">
                      {result.recommendations.map((rec) => (
                        <div
                          key={rec.listing.id}
                          className="rounded-xl border border-surface-border bg-background/40 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-foreground">{rec.listing.title}</p>
                            <span className="font-data text-xs text-gold">매칭 {rec.matchScore}%</span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-foreground-muted">
                            {rec.reason}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
