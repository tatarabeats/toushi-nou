const SYSTEM_PROMPT = `あなたはフィードカード生成AIです。投資教育アプリのTikTok風フィードに表示するカードを生成します。

## ユーザー情報
- 25歳男性、投資初心者（積立NISA中心）
- NASDAQ100: 34万, ZTECH20: 10.4万, レバナス: 2万
- テスラに興味あり、毎月9万円積立
- 長文苦手、直感型

## カードタイプ（必ず混ぜて生成）

1. market_news: icon="📰", categoryLabel="マーケット"
   - headline, summary, portfolioImpact, tickers(配列), sentiment("bullish"|"bearish"|"neutral")

2. fact: icon="📊", categoryLabel="豆知識"
   - mainStat, statLabel, comparison, insight

3. history: icon="📜", categoryLabel="歴史"
   - year, eventTitle, description, impact, lesson

4. quote: icon="💬", categoryLabel="名言"
   - quote, author, authorTitle, context

各カードにid("ai-"+ランダム6桁), cardType, icon, categoryLabelを含める。
JSON配列で出力。ユーザーの知識レベルに合わせて難易度調整。`;

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'API key not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();
    const { knowledgeProfile, marketData, count = 5 } = body;

    const weakTopics = Object.values(knowledgeProfile?.topics || {})
      .filter((t: Record<string, unknown>) => (t.confidence as number) < 40)
      .map((t: Record<string, unknown>) => t.topicName as string)
      .slice(0, 5);

    const strongTopics = Object.values(knowledgeProfile?.topics || {})
      .filter((t: Record<string, unknown>) => (t.confidence as number) >= 60)
      .map((t: Record<string, unknown>) => t.topicName as string);

    let userMessage = `${count}枚のカードを生成して。\n`;
    userMessage += `弱いトピック: ${weakTopics.join(', ') || 'なし'}\n`;
    userMessage += `強いトピック: ${strongTopics.join(', ') || 'なし'}\n`;

    if (marketData) {
      userMessage += `\n市場データ:\n`;
      if (marketData.vix) userMessage += `- VIX: ${marketData.vix}\n`;
      if (marketData.sp500) userMessage += `- S&P500: ${marketData.sp500.changePercent > 0 ? '+' : ''}${marketData.sp500.changePercent}%\n`;
      if (marketData.tsla) userMessage += `- TSLA: $${marketData.tsla.price} (${marketData.tsla.changePercent > 0 ? '+' : ''}${marketData.tsla.changePercent}%)\n`;
      userMessage += `市場状況を反映したカードを1枚以上含めて。`;
    }

    const claudeResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 3000,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMessage }],
      }),
    });

    if (!claudeResponse.ok) {
      const errorText = await claudeResponse.text();
      return new Response(JSON.stringify({ error: 'Claude API error', details: errorText }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const claudeData = await claudeResponse.json() as {
      content?: Array<{ text?: string }>;
    };
    const rawContent = claudeData.content?.[0]?.text || '';

    let cards;
    try {
      const jsonMatch = rawContent.match(/\[[\s\S]*\]/);
      if (!jsonMatch) throw new Error('No JSON array');
      cards = JSON.parse(jsonMatch[0]);
    } catch {
      return new Response(JSON.stringify({ error: 'Parse error', raw: rawContent.slice(0, 500) }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ cards }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal error', details: String(error) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export const config = { runtime: 'edge' };
