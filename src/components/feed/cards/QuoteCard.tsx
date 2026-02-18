import type { QuoteCard as QuoteCardType } from '../../../types/feed';

export function QuoteCard({ card }: { card: QuoteCardType }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      {/* Decorative quote mark */}
      <div className="text-7xl text-duo-green/20 leading-none font-serif select-none">
        &ldquo;
      </div>

      {/* Quote text */}
      <p className="text-lg font-bold leading-relaxed text-duo-text px-2 -mt-4">
        {card.quote}
      </p>

      {/* Author */}
      <div>
        <div className="text-sm font-extrabold text-duo-green">
          {card.author}
        </div>
        <div className="text-xs text-duo-text-muted mt-1">
          {card.authorTitle}
        </div>
      </div>

      {/* Context */}
      <div className="bg-duo-bg-card rounded-2xl px-5 py-4 w-full">
        <p className="text-sm leading-relaxed text-duo-text-secondary">
          {card.context}
        </p>
      </div>
    </div>
  );
}
