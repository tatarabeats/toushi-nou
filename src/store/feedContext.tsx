import { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react';
import type { FeedCard } from '../types/feed';
import { sampleFeedCards } from '../data/feedCards';
import { shuffle } from '../utils/shuffle';

interface FeedState {
  cards: FeedCard[];
  currentIndex: number;
}

type FeedAction =
  | { type: 'NEXT_CARD' }
  | { type: 'PREV_CARD' }
  | { type: 'ADD_CARDS'; payload: FeedCard[] };

function feedReducer(state: FeedState, action: FeedAction): FeedState {
  switch (action.type) {
    case 'NEXT_CARD': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.cards.length) {
        // Reshuffle and loop
        return { cards: shuffle(state.cards), currentIndex: 0 };
      }
      return { ...state, currentIndex: nextIndex };
    }
    case 'PREV_CARD': {
      if (state.currentIndex <= 0) return state;
      return { ...state, currentIndex: state.currentIndex - 1 };
    }
    case 'ADD_CARDS': {
      // Insert new cards after the current position (so user will see them soon)
      const before = state.cards.slice(0, state.currentIndex + 1);
      const newCards = shuffle(action.payload);
      const after = state.cards.slice(state.currentIndex + 1);
      return {
        ...state,
        cards: [...before, ...newCards, ...after],
      };
    }
    default:
      return state;
  }
}

interface FeedContextType {
  feedState: FeedState;
  currentCard: FeedCard | null;
  nextCard: () => void;
  prevCard: () => void;
  addCards: (cards: FeedCard[]) => void;
}

const FeedContext = createContext<FeedContextType | null>(null);

export function FeedProvider({ children }: { children: ReactNode }) {
  const [feedState, dispatch] = useReducer(feedReducer, {
    cards: shuffle(sampleFeedCards),
    currentIndex: 0,
  });

  const currentCard = feedState.cards[feedState.currentIndex] ?? null;
  const nextCard = useCallback(() => dispatch({ type: 'NEXT_CARD' }), []);
  const prevCard = useCallback(() => dispatch({ type: 'PREV_CARD' }), []);
  const addCards = useCallback((cards: FeedCard[]) => dispatch({ type: 'ADD_CARDS', payload: cards }), []);

  return (
    <FeedContext.Provider value={{ feedState, currentCard, nextCard, prevCard, addCards }}>
      {children}
    </FeedContext.Provider>
  );
}

export function useFeed() {
  const ctx = useContext(FeedContext);
  if (!ctx) throw new Error('useFeed must be used within FeedProvider');
  return ctx;
}
