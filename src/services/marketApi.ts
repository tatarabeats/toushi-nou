import type { MarketSnapshot } from '../types/feed';

let cachedMarket: { data: MarketSnapshot; timestamp: number } | null = null;
const CACHE_TTL = 5 * 60 * 1000;

export async function fetchMarketData(): Promise<MarketSnapshot> {
  if (cachedMarket && Date.now() - cachedMarket.timestamp < CACHE_TTL) {
    return cachedMarket.data;
  }

  const [serverData, fearGreed, usdJpy] = await Promise.all([
    fetchFromServer(),
    fetchFearGreed(),
    fetchUsdJpy(),
  ]);

  const result: MarketSnapshot = {
    ...serverData,
    fearGreedIndex: fearGreed,
    usdJpy: usdJpy,
  };

  cachedMarket = { data: result, timestamp: Date.now() };
  return result;
}

async function fetchFromServer(): Promise<MarketSnapshot> {
  try {
    const res = await fetch('/api/market');
    if (!res.ok) throw new Error('Market API error');
    return await res.json();
  } catch {
    return {
      vix: null, sp500: null, nasdaq: null, tsla: null, nvda: null,
      usdJpy: null, fearGreedIndex: null, fetchedAt: new Date().toISOString(),
    };
  }
}

async function fetchFearGreed(): Promise<{ value: number; label: string } | null> {
  try {
    const res = await fetch('https://api.alternative.me/fng/?limit=1');
    if (!res.ok) return null;
    const data = await res.json() as { data?: Array<{ value: string; value_classification: string }> };
    const item = data.data?.[0];
    if (!item) return null;
    return { value: parseInt(item.value, 10), label: item.value_classification };
  } catch {
    return null;
  }
}

async function fetchUsdJpy(): Promise<number | null> {
  try {
    const res = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json');
    if (!res.ok) return null;
    const data = await res.json() as { usd?: { jpy?: number } };
    return data.usd?.jpy ?? null;
  } catch {
    return null;
  }
}
