import { AiSeal } from "./AiSeal";
import { brand } from "@/lib/brand";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <div className="mb-6 flex items-center gap-2 text-xs tracking-[0.2em] text-foreground-muted">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-gold-bright" />
            공인중개사 {brand.ceo} · 광주 상무지구
          </div>

          <h1 className="font-display text-4xl leading-[1.25] text-foreground md:text-5xl md:leading-[1.2]">
            감<span className="text-foreground-muted">(感)</span>이 아니라
            <br />
            데이터로 짚어드립니다
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground-muted">
            {brand.fullName}는 치평동·상무중앙로 7 중심의 현장 경험과 AI 분석을 함께 사용합니다.
            시세 추정, 매물 매칭, 실시간 상담까지 — 숫자로 확인하고 결정하세요.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#estimate"
              className="rounded-full bg-gold px-7 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.02] hover:bg-gold-bright"
            >
              지금 AI 시세 확인하기
            </a>
            <a
              href="#chat"
              className="rounded-full border border-surface-border px-7 py-3 text-sm text-foreground transition-colors hover:border-gold-dim hover:text-gold-bright"
            >
              AI 상담사와 대화하기
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative flex flex-col items-center gap-6 rounded-3xl border border-surface-border bg-surface/60 px-10 py-12 backdrop-blur-sm">
            <AiSeal size={140} />
            <p className="text-center font-data text-xs leading-relaxed text-foreground-muted">
              등록번호 {brand.registrationNumber}
              <br />
              {brand.name} 정식 등록 공인중개사무소
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
