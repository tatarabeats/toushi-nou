import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { FeedCard as FeedCardType } from '../../types/feed';
import { useFeed } from '../../store/feedContext';
import { useMarketData } from '../../hooks/useMarketData';
import { FeedCard } from './FeedCard';
import { MarketBanner } from '../market/MarketBanner';
import { DialogueScreen } from '../dialogue/DialogueScreen';

const SWIPE_THRESHOLD = 80;
const VELOCITY_THRESHOLD = 400;

const cardVariants: Variants = {
  initial: (d: 'up' | 'down') => ({
    y: d === 'up' ? '100%' : '-100%',
    opacity: 0,
  }),
  animate: {
    y: 0,
    opacity: 1,
  },
  exit: (d: 'up' | 'down') => ({
    y: d === 'up' ? '-100%' : '100%',
    opacity: 0,
  }),
};

export function FeedScreen() {
  const { feedState, currentCard, nextCard, prevCard } = useFeed();
  const { marketData, isLoading: marketLoading } = useMarketData();
  const [direction, setDirection] = useState<'up' | 'down'>('up');
  const [dialogueCard, setDialogueCard] = useState<FeedCardType | null>(null);
  const showHint = feedState.currentIndex < 3;

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { y: number }; velocity: { y: number } }) => {
      const { offset, velocity } = info;

      if (offset.y < -SWIPE_THRESHOLD || velocity.y < -VELOCITY_THRESHOLD) {
        setDirection('up');
        nextCard();
      } else if (offset.y > SWIPE_THRESHOLD || velocity.y > VELOCITY_THRESHOLD) {
        setDirection('down');
        prevCard();
      }
    },
    [nextCard, prevCard]
  );

  const handleDeepDive = useCallback(() => {
    if (currentCard) {
      setDialogueCard(currentCard);
    }
  }, [currentCard]);

  const handleCloseDialogue = useCallback(() => {
    setDialogueCard(null);
  }, []);

  if (!currentCard) return null;

  return (
    <div
      className="fixed inset-0 bg-duo-bg overflow-hidden"
      style={{ touchAction: 'none', overscrollBehavior: 'none' }}
    >
      {/* Market Banner at top */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-duo-bg-surface/90 backdrop-blur-sm border-b border-duo-border/30">
        <div className="pt-[env(safe-area-inset-top)]">
          <MarketBanner data={marketData} isLoading={marketLoading} />
        </div>
      </div>

      {/* Card counter */}
      <div className="fixed top-14 right-4 z-40 text-xs text-duo-text-muted font-bold bg-duo-bg-card/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
        {feedState.currentIndex + 1} / {feedState.cards.length}
      </div>

      <AnimatePresence mode="popLayout" custom={direction}>
        <motion.div
          key={currentCard.id + '-' + feedState.currentIndex}
          className="absolute inset-0"
          custom={direction}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          style={{ willChange: 'transform' }}
        >
          <FeedCard
            card={currentCard}
            showSwipeHint={showHint}
            onDeepDive={handleDeepDive}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dialogue overlay */}
      {dialogueCard && (
        <DialogueScreen
          card={dialogueCard}
          isOpen={!!dialogueCard}
          onClose={handleCloseDialogue}
        />
      )}
    </div>
  );
}
