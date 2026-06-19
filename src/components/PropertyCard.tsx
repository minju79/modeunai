import type { Listing } from "@/lib/listings";

function formatPrice(listing: Listing) {
  if (listing.dealType === "매매") {
    const eok = Math.floor(listing.priceManwon / 10000);
    const rest = listing.priceManwon % 10000;
    return rest === 0 ? `${eok}억원` : `${eok}억 ${rest.toLocaleString()}만원`;
  }
  if (listing.dealType === "전세") {
    return `전세 ${(listing.depositManwon ?? 0).toLocaleString()}만원`;
  }
  return `월세 ${(listing.depositManwon ?? 0).toLocaleString()}/${listing.monthlyRentManwon}만원`;
}

export function PropertyCard({
  listing,
  matchScore,
  onDelete,
}: {
  listing: Listing;
  matchScore?: number;
  onDelete?: () => void;
}) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-surface-border bg-surface/40 transition-colors hover:border-gold-dim">
      <div
        className="relative flex h-40 items-end p-4"
        style={{
          background:
            "linear-gradient(135deg, var(--background-elevated) 0%, var(--surface) 60%, var(--gold-dim) 140%)",
        }}
      >
        <span className="rounded-full border border-surface-border bg-background/70 px-3 py-1 text-xs text-foreground-muted">
          {listing.type}
        </span>
        {typeof matchScore === "number" && (
          <span className="font-data absolute right-4 top-4 rounded-full bg-gold/15 px-2.5 py-1 text-xs text-gold-bright">
            AI 매칭 {matchScore}%
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <h3 className="text-base font-medium text-foreground">{listing.title}</h3>
            <span className="text-xs text-foreground-muted">{listing.dong}</span>
          </div>
          {onDelete ? (
            <button
              type="button"
              onClick={onDelete}
              className="rounded-full border border-destructive/20 bg-destructive/10 px-3 py-1.5 text-[0.7rem] text-destructive transition hover:bg-destructive/20"
            >
              삭제
            </button>
          ) : null}
        </div>

        <p className="font-data mt-2 text-lg text-gold-bright">{formatPrice(listing)}</p>

        <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{listing.summary}</p>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-surface-border pt-4 text-xs text-foreground-muted">
          <div>
            <dt className="text-foreground-muted/70">평수</dt>
            <dd className="font-data mt-0.5 text-foreground">{listing.pyeong}평</dd>
          </div>
          <div>
            <dt className="text-foreground-muted/70">방/욕실</dt>
            <dd className="font-data mt-0.5 text-foreground">
              {listing.rooms}/{listing.bathrooms}
            </dd>
          </div>
          <div>
            <dt className="text-foreground-muted/70">준공</dt>
            <dd className="font-data mt-0.5 text-foreground">{listing.builtYear}</dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {listing.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-surface-border px-2.5 py-1 text-[0.7rem] text-foreground-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
