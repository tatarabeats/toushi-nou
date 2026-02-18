import type { KnowledgeProfile, TopicKnowledge } from '../types/feed';
import { INVESTMENT_TOPICS } from '../data/topics';

const STORAGE_KEY = 'toushi_knowledge_profile';

export function createDefaultKnowledgeProfile(): KnowledgeProfile {
  const topics: Record<string, TopicKnowledge> = {};
  for (const topic of INVESTMENT_TOPICS) {
    topics[topic.id] = {
      topicId: topic.id,
      topicName: topic.name,
      known: false,
      confidence: 0,
      lastTested: null,
      timesEncountered: 0,
      timesCorrect: 0,
    };
  }
  return { topics, totalDialogues: 0, lastActiveDate: '' };
}

export function loadKnowledgeProfile(): KnowledgeProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const profile = JSON.parse(raw) as KnowledgeProfile;
      // Migration: add any new topics
      for (const topic of INVESTMENT_TOPICS) {
        if (!profile.topics[topic.id]) {
          profile.topics[topic.id] = {
            topicId: topic.id,
            topicName: topic.name,
            known: false,
            confidence: 0,
            lastTested: null,
            timesEncountered: 0,
            timesCorrect: 0,
          };
        }
      }
      return profile;
    }
  } catch {
    // corrupted
  }
  return createDefaultKnowledgeProfile();
}

export function saveKnowledgeProfile(profile: KnowledgeProfile): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export function updateTopicFromDialogue(
  profile: KnowledgeProfile,
  topicId: string,
  confidenceDelta: number
): KnowledgeProfile {
  const topic = profile.topics[topicId];
  if (!topic) return profile;

  const newConfidence = Math.max(0, Math.min(100, topic.confidence + confidenceDelta));
  return {
    ...profile,
    topics: {
      ...profile.topics,
      [topicId]: {
        ...topic,
        confidence: newConfidence,
        known: newConfidence >= 60,
        lastTested: new Date().toISOString(),
        timesEncountered: topic.timesEncountered + 1,
        timesCorrect: confidenceDelta > 0 ? topic.timesCorrect + 1 : topic.timesCorrect,
      },
    },
  };
}
