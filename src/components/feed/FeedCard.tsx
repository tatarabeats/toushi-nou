import type { FeedCard as FeedCardType } from '../../types/feed';
import { FeedCardShell } from './FeedCardShell';
import { MarketNewsCard } from './cards/MarketNewsCard';
import { FactCard } from './cards/FactCard';
import { HistoryCard } from './cards/HistoryCard';
import { QuoteCard } from './cards/QuoteCard';

interface FeedCardProps {
  card: FeedCardType;
  showSwipeHint?: boolean;
  onDeepDive?: () => void;
}

export function FeedCard({ card, showSwipeHint, onDeepDive }: FeedCardProps) {
  return (
    <FeedCardShell card={card} showSwipeHint={showSwipeHint} onDeepDive={onDeepDive}>
      {card.cardType === 'market_news' && <MarketNewsCard card={card} />}
      {card.cardType === 'fact' && <FactCard card={card} />}
      {card.cardType === 'history' && <HistoryCard card={card} />}
      {card.cardType === 'quote' && <QuoteCard card={card} />}
    </FeedCardShell>
  );
}
