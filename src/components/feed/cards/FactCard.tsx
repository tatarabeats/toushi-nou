import type { FactCard as FactCardType } from '../../../types/feed';

export function FactCard({ card }: { card: FactCardType }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      {/* Big stat */}
      <div>
        <div className="text-5xl font-extrabold text-duo-gold leading-none">
          {card.mainStat}
        </div>
        <div className="text-sm text-duo-text-muted mt-2 font-bold">
          {card.statLabel}
        </div>
      </div>

      {/* Comparison */}
      <div className="bg-duo-bg-card rounded-2xl px-5 py-4 w-full">
        <p className="text-sm text-duo-text-secondary leading-relaxed">
          {card.comparison}
        </p>
      </div>

      {/* Insight */}
      <p className="text-sm leading-relaxed text-duo-text px-2">
        {card.insight}
      </p>
    </div>
  );
}
