import { useState } from 'react';

interface Props {
  choices: string[];
  onSelect: (choice: string) => void;
}

export function DialogueChoices({ choices, onSelect }: Props) {
  const [freeText, setFreeText] = useState('');
  const [showInput, setShowInput] = useState(false);

  const handleSubmitFree = () => {
    const trimmed = freeText.trim();
    if (!trimmed) return;
    onSelect(trimmed);
    setFreeText('');
    setShowInput(false);
  };

  return (
    <div className="flex flex-col gap-2">
      {choices.map((choice, index) => (
        <button
          key={index}
          onClick={() => onSelect(choice)}
          className="choice-card text-sm text-duo-text font-bold text-left"
        >
          <span className="w-6 h-6 rounded-full bg-duo-bg-surface text-duo-text-muted text-xs flex items-center justify-center font-bold shrink-0">
            {String.fromCharCode(65 + index)}
          </span>
          <span>{choice}</span>
        </button>
      ))}

      {/* Free text input toggle */}
      {!showInput ? (
        <button
          onClick={() => setShowInput(true)}
          className="choice-card text-sm text-duo-text-secondary font-bold text-left border-dashed"
        >
          <span className="w-6 h-6 rounded-full bg-duo-bg-surface text-duo-blue text-xs flex items-center justify-center font-bold shrink-0">
            ✏️
          </span>
          <span>自分の言葉で聞く…</span>
        </button>
      ) : (
        <div className="flex gap-2">
          <input
            type="text"
            value={freeText}
            onChange={(e) => setFreeText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmitFree()}
            placeholder="聞きたいことを入力…"
            autoFocus
            className="flex-1 bg-duo-bg-card border-2 border-duo-border rounded-2xl px-4 py-3 text-sm text-duo-text placeholder:text-duo-text-muted focus:border-duo-blue focus:outline-none"
          />
          <button
            onClick={handleSubmitFree}
            disabled={!freeText.trim()}
            className="btn-duo btn-duo-blue px-4 py-3 text-sm disabled:opacity-40"
          >
            送信
          </button>
        </div>
      )}
    </div>
  );
}
