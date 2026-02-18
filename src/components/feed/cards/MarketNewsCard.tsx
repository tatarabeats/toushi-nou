import type { MarketNewsCard as MarketNewsCardType } from '../../../types/feed';

const sentimentConfig = {
  bullish: { color: 'text-duo-green', label: '強気' },
  bearish: { color: 'text-duo-red', label: '弱気' },
  neutral: { color: 'text-duo-text-secondary', label: '中立' },
} as const;

export function MarketNewsCard({ card }: { card: MarketNewsCardType }) {
  const sentiment = sentimentConfig[card.sentiment];

  return (
    <div className="flex flex-col gap-5">
      {/* Headline */}
      <h1 className="text-2xl font-extrabold leading-tight text-duo-text">
        {card.headline}
      </h1>

      {/* Summary */}
      <p className="text-sm leading-relaxed text-duo-text-secondary">
        {card.summary}
      </p>

      {/* Portfolio impact */}
      <div className="bg-duo-bg-card rounded-2xl p-4 border border-duo-blue/30">
        <div className="text-xs font-bold text-duo-blue mb-2">
          YOUR PORTFOLIO
        </div>
        <p className="text-sm leading-relaxed text-duo-text">
          {card.portfolioImpact}
        </p>
      </div>

      {/* Tickers + Sentiment */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {card.tickers.map((ticker) => (
            <span
              key={ticker}
              className="px-2.5 py-1 rounded-lg bg-duo-bg-surface text-xs font-bold text-duo-text-secondary"
            >
              {ticker}
            </span>
          ))}
        </div>
        <span className={`text-xs font-bold ${sentiment.color}`}>
          {sentiment.label}
        </span>
      </div>
    </div>
  );
}
