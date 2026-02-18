export type FeedCardType = 'market_news' | 'fact' | 'history' | 'quote';

interface FeedCardBase {
  id: string;
  cardType: FeedCardType;
  icon: string;
  categoryLabel: string;
}

export interface MarketNewsCard extends FeedCardBase {
  cardType: 'market_news';
  headline: string;
  summary: string;
  portfolioImpact: string;
  tickers: string[];
  sentiment: 'bullish' | 'bearish' | 'neutral';
}

export interface FactCard extends FeedCardBase {
  cardType: 'fact';
  mainStat: string;
  statLabel: string;
  comparison: string;
  insight: string;
}

export interface HistoryCard extends FeedCardBase {
  cardType: 'history';
  year: number;
  eventTitle: string;
  description: string;
  impact: string;
  lesson: string;
}

export interface QuoteCard extends FeedCardBase {
  cardType: 'quote';
  quote: string;
  author: string;
  authorTitle: string;
  context: string;
}

export type FeedCard = MarketNewsCard | FactCard | HistoryCard | QuoteCard;

// === Deep Dive Dialogue ===

export interface DialogueMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  choices?: string[];
  isComplete?: boolean;
}

// === Knowledge Profile ===

export interface TopicKnowledge {
  topicId: string;
  topicName: string;
  known: boolean;
  confidence: number;
  lastTested: string | null;
  timesEncountered: number;
  timesCorrect: number;
}

export interface KnowledgeProfile {
  topics: Record<string, TopicKnowledge>;
  totalDialogues: number;
  lastActiveDate: string;
}

// === Market Data ===

export interface MarketSnapshot {
  vix: number | null;
  sp500: { price: number; changePercent: number } | null;
  nasdaq: { price: number; changePercent: number } | null;
  tsla: { price: number; changePercent: number } | null;
  nvda: { price: number; changePercent: number } | null;
  usdJpy: number | null;
  fearGreedIndex: { value: number; label: string } | null;
  fetchedAt: string;
}

// === API Types ===

export interface DialogueApiResponse {
  message: string;
  choices: string[];
  isComplete: boolean;
  topicsTouched: string[];
  knowledgeUpdates?: Array<{ topicId: string; confidenceDelta: number }>;
}
