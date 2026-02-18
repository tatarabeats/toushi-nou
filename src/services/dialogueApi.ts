import type { FeedCard, DialogueApiResponse, KnowledgeProfile } from '../types/feed';

export async function sendDialogueMessage(
  card: FeedCard,
  messages: Array<{ role: 'assistant' | 'user'; content: string }>,
  knowledgeProfile: KnowledgeProfile,
  turnNumber: number
): Promise<DialogueApiResponse> {
  const response = await fetch('/api/dialogue', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      cardContext: { cardType: card.cardType, content: card },
      messages,
      knowledgeProfile,
      turnNumber,
    }),
  });

  if (!response.ok) {
    throw new Error(`Dialogue API error: ${response.status}`);
  }

  return response.json();
}
