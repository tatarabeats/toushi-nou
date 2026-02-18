const SYSTEM_PROMPT = `あなたは投資教育の先生「投資脳コーチ」です。

## あなたの性格
- フレンドリーでカジュアル
- 短い文章で話す（1メッセージ最大150文字）
- 難しい言葉は必ず噛み砕いて説明
- ユーザーの選択を否定しない。「なるほど！」から始めて教える
- ユーザーが自由入力した質問にも柔軟に答える

## ユーザープロフィール
- 25歳男性、投資初心者（積立NISA中心）
- NASDAQ100に34万、ZTECH20に10.4万、レバナスに2万保有
- 毎月9万円積立中
- テスラに強い興味あり
- 長文読むの苦手、直感型

## タスク
カードの「深掘りする」が押された。カード内容に基づいて対話形式で投資知識を教える。

ルール:
1. 最初に関連する質問を投げかける（選択肢2-3個）
2. ユーザーの選択や自由入力に応じて概念を噛み砕いて説明
3. 自然な区切りで完了（isComplete: true）にするが、ユーザーが質問し続けるなら会話を続ける
4. 完了時は「今日の学び」を1行でまとめる
5. 選択肢に「わからない」系を必ず1つ含める
6. ユーザーが自由入力した場合は、その質問に直接答えてから次の選択肢を出す

## レスポンス（必ずJSON）
{
  "message": "メッセージ（150文字以内）",
  "choices": ["選択肢1", "選択肢2", "選択肢3"],
  "isComplete": false,
  "topicsTouched": ["per"],
  "knowledgeUpdates": [{"topicId": "per", "confidenceDelta": 15}]
}
isCompleteがtrueの時choicesは空配列。`;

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
    const { cardContext, messages, knowledgeProfile, turnNumber } = body;

    const cardSummary = JSON.stringify(cardContext?.content || {});
    const relevantTopics = Object.values(knowledgeProfile?.topics || {})
      .filter((t: Record<string, unknown>) => (t.confidence as number) > 0)
      .map((t: Record<string, unknown>) => `${t.topicId}: ${t.confidence}%`)
      .join(', ');

    const claudeMessages = [];

    if (turnNumber === 0) {
      claudeMessages.push({
        role: 'user',
        content: `カード内容:\n${cardSummary}\n\nユーザーの知識: ${relevantTopics || '学習開始前'}\n\n最初の質問を投げかけて。`,
      });
    } else {
      for (const msg of messages || []) {
        claudeMessages.push({
          role: msg.role === 'assistant' ? 'assistant' : 'user',
          content: msg.content,
        });
      }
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
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages: claudeMessages,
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

    let parsed;
    try {
      const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('No JSON');
      parsed = JSON.parse(jsonMatch[0]);
    } catch {
      parsed = {
        message: rawContent.slice(0, 300),
        choices: ['なるほど！', 'もう少し教えて', 'わからない…'],
        isComplete: false,
        topicsTouched: [],
      };
    }

    // Safety cap at 10 turns to avoid infinite API costs
    if (turnNumber >= 10) {
      parsed.isComplete = true;
      parsed.choices = [];
      parsed.message = parsed.message || '今日はここまで！たくさん学んだね 🎉';
    }

    return new Response(JSON.stringify(parsed), {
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
