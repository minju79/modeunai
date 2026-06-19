import { brand } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t border-surface-border py-12">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-display text-base text-foreground">{brand.name}</p>

        <div className="mt-4 grid gap-1 text-xs leading-relaxed text-foreground-muted md:flex md:flex-wrap md:gap-x-6">
          <span>상호: {brand.fullName}</span>
          <span>대표: {brand.ceo}</span>
          <span>등록번호: {brand.registrationNumber}</span>
          <span>소재지: {brand.address}</span>
          <span>전화: {brand.phone}</span>
        </div>

        <p className="mt-6 text-xs text-foreground-muted/70">
          AI 시세 추정 및 매물 추천은 참고용 정보로, 법적 효력이 있는 감정평가를 대체하지
          않습니다. © {new Date().getFullYear()} {brand.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
