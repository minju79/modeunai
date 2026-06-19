import { brand } from "@/lib/brand";

export function AgentIntro() {
  return (
    <section className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs tracking-[0.2em] text-gold">대표 인사말</p>
        <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
          {brand.ceo} 공인중개사
        </h2>
        {/* Placeholder bio copy — swap in the CEO's real background, license history, and specialty before launch. */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-foreground-muted">
          &ldquo;좋은 매물을 찾는 일은 결국 정확한 정보에서 시작됩니다. {brand.name}는 치평동
          중심 상무중앙로 7 현장을 가장 잘 아는 공인중개사와, 데이터를 가장 빠르게 분석하는 AI를
          함께 붙여 고객님께 더 나은 선택지를 드리고자 합니다.&rdquo;
        </p>
        <p className="mt-6 font-display text-sm text-foreground-muted">— {brand.ceo}</p>
      </div>
    </section>
  );
}
