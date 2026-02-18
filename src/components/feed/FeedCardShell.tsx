import type { ReactNode } from 'react';
import type { FeedCard } from '../../types/feed';

const accentColors: Record<FeedCard['cardType'], string> = {
  market_news: 'from-duo-blue/10',
  fact: 'from-duo-gold/10',
  history: 'from-duo-purple/10',
  quote: 'from-duo-green/10',
};

const pillColors: Record<FeedCard['cardType'], string> = {
  market_news: 'bg-duo-blue/20 text-duo-blue',
  fact: 'bg-duo-gold/20 text-duo-gold',
  history: 'bg-duo-purple/20 text-duo-purple',
  quote: 'bg-duo-green/20 text-duo-green',
};

interface FeedCardShellProps {
  card: FeedCard;
  children: ReactNode;
  showSwipeHint?: boolean;
  onDeepDive?: () => void;
}

export function FeedCardShell({ card, children, showSwipeHint, onDeepDive }: FeedCardShellProps) {
  return (
    <div
      className={`w-full h-full flex flex-col bg-gradient-to-b ${accentColors[card.cardType]} to-duo-bg`}
    >
      {/* Category pill */}
      <div className="px-5 pt-14 pb-2">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${pillColors[card.cardType]}`}
        >
          <span>{card.icon}</span>
          <span>{card.categoryLabel}</span>
        </span>
      </div>

      {/* Card content */}
      <div className="flex-1 px-5 flex flex-col justify-center overflow-y-auto">
        {children}
      </div>

      {/* Bottom area */}
      <div className="px-5 pb-24 flex flex-col items-center gap-3">
        <button
          onClick={onDeepDive}
          className="btn-duo btn-duo-green w-full py-3 text-sm"
        >
          🧠 深掘りする
        </button>

        {showSwipeHint && (
          <div className="flex flex-col items-center text-duo-text-muted text-xs animate-bounce">
            <span className="text-lg">^</span>
            <span>スワイプして次へ</span>
          </div>
        )}
      </div>
    </div>
  );
}
