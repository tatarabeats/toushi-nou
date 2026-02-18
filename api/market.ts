interface FinnhubQuote {
  c: number;
  dp: number;
}

async function fetchQuote(symbol: string, apiKey: string): Promise<FinnhubQuote | null> {
  try {
    const res = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`);
    if (!res.ok) return null;
    return await res.json() as FinnhubQuote;
  } catch {
    return null;
  }
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiKey = process.env.FINNHUB_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'Finnhub API key not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const [sp500, nasdaq, tsla, nvda] = await Promise.all([
    fetchQuote('SPY', apiKey),
    fetchQuote('QQQ', apiKey),
    fetchQuote('TSLA', apiKey),
    fetchQuote('NVDA', apiKey),
  ]);

  let vix: number | null = null;
  try {
    const vixRes = await fetch(`https://finnhub.io/api/v1/quote?symbol=VIX&token=${apiKey}`);
    if (vixRes.ok) {
      const vixData = await vixRes.json() as FinnhubQuote;
      vix = vixData.c || null;
    }
  } catch { /* ignore */ }

  const result = {
    vix,
    sp500: sp500 ? { price: sp500.c, changePercent: sp500.dp } : null,
    nasdaq: nasdaq ? { price: nasdaq.c, changePercent: nasdaq.dp } : null,
    tsla: tsla ? { price: tsla.c, changePercent: tsla.dp } : null,
    nvda: nvda ? { price: nvda.c, changePercent: nvda.dp } : null,
    usdJpy: null,
    fearGreedIndex: null,
    fetchedAt: new Date().toISOString(),
  };

  return new Response(JSON.stringify(result), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, s-maxage=300',
    },
  });
}

export const config = { runtime: 'edge' };
