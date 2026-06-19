import { brand } from "@/lib/brand";

export function CtaBanner() {
  return (
    <section className="border-t border-surface-border py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-display text-2xl text-foreground md:text-3xl">
          지금 바로 AI와 상담을 시작하세요
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
          전화 한 통 전에, AI가 먼저 답해드립니다. {brand.phone}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#chat"
            className="rounded-full bg-gold px-8 py-3 text-sm font-medium text-background transition-colors hover:bg-gold-bright"
          >
            AI 상담 시작하기
          </a>
          <a
            href={`tel:${brand.phone}`}
            className="rounded-full border border-surface-border px-8 py-3 text-sm text-foreground transition-colors hover:border-gold-dim hover:text-gold-bright"
          >
            전화 상담 {brand.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
