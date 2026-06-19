import { brand } from "@/lib/brand";
import { AiSeal } from "./AiSeal";

const highlights = [
  {
    title: "정식 등록 공인중개사무소",
    desc: `등록번호 ${brand.registrationNumber}, 광주 상무지구 소재.`,
  },
  {
    title: "AI 분석 + 현장 경험",
    desc: "데이터 기반 시세 추정과 공인중개사의 현장 판단을 함께 제공합니다.",
  },
  {
    title: "24시간 AI 상담",
    desc: "영업시간 이후에도 AI 상담사가 즉시 응답합니다.",
  },
];

export function TrustSection() {
  return (
    <section id="trust" className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div className="flex justify-center md:justify-start">
            <AiSeal size={160} label="등록 직인" />
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] text-gold">신뢰할 수 있는 이유</p>
            <h2 className="mt-3 font-display text-3xl text-foreground md:text-4xl">
              직인 하나에도 책임을 담습니다
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.title}>
                  <p className="text-sm font-medium text-foreground">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
