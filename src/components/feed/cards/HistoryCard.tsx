import type { HistoryCard as HistoryCardType } from '../../../types/feed';

export function HistoryCard({ card }: { card: HistoryCardType }) {
  return (
    <div className="flex flex-col gap-5">
      {/* Year */}
      <div className="text-5xl font-extrabold text-duo-text-muted/30 leading-none">
        {card.year}
      </div>

      {/* Event title */}
      <h2 className="text-xl font-extrabold text-duo-text leading-tight">
        {card.eventTitle}
      </h2>

      {/* Description */}
      <p className="text-sm leading-relaxed text-duo-text-secondary">
        {card.description}
      </p>

      {/* Impact */}
      <div className="text-3xl font-extrabold text-duo-red text-center py-2">
        {card.impact}
      </div>

      {/* Lesson */}
      <div className="bg-duo-bg-card rounded-2xl p-4 border border-duo-purple/30">
        <div className="text-xs font-bold text-duo-purple mb-2">LESSON</div>
        <p className="text-sm leading-relaxed text-duo-text">
          {card.lesson}
        </p>
      </div>
    </div>
  );
}
