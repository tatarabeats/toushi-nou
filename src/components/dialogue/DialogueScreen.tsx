import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { FeedCard, DialogueMessage, DialogueApiResponse, KnowledgeProfile } from '../../types/feed';
import { sendDialogueMessage } from '../../services/dialogueApi';
import { loadKnowledgeProfile, saveKnowledgeProfile, updateTopicFromDialogue } from '../../services/knowledgeStore';
import { DialogueMessageBubble } from './DialogueMessage';
import { DialogueChoices } from './DialogueChoice';

interface Props {
  card: FeedCard;
  isOpen: boolean;
  onClose: () => void;
}

export function DialogueScreen({ card, isOpen, onClose }: Props) {
  const [messages, setMessages] = useState<DialogueMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [turnNumber, setTurnNumber] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const knowledgeRef = useRef<KnowledgeProfile>(loadKnowledgeProfile());
  const startedRef = useRef(false);

  useEffect(() => {
    if (isOpen && !startedRef.current) {
      startedRef.current = true;
      startDialogue();
    }
    if (!isOpen) {
      startedRef.current = false;
    }
  }, [isOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const startDialogue = useCallback(async () => {
    setIsLoading(true);
    try {
      const response: DialogueApiResponse = await sendDialogueMessage(
        card, [], knowledgeRef.current, 0
      );
      setMessages([{
        id: 'msg-0',
        role: 'assistant',
        content: response.message,
        choices: response.choices,
        isComplete: response.isComplete,
      }]);
      setTurnNumber(1);
      if (response.isComplete) setIsComplete(true);
    } catch {
      setMessages([{
        id: 'msg-error',
        role: 'assistant',
        content: 'ごめん、接続エラー。もう一回試してみて！',
        choices: [],
        isComplete: true,
      }]);
      setIsComplete(true);
    } finally {
      setIsLoading(false);
    }
  }, [card]);

  const handleChoice = useCallback(async (choice: string) => {
    // If we were in "complete" state but user wants to continue, reset
    if (isComplete) {
      setIsComplete(false);
    }

    const userMsg: DialogueMessage = {
      id: `msg-user-${turnNumber}`,
      role: 'user',
      content: choice,
    };
    setMessages(prev => [...prev, userMsg]);

    const history = [...messages, userMsg].map(m => ({
      role: m.role,
      content: m.content,
    }));

    setIsLoading(true);
    try {
      const response = await sendDialogueMessage(
        card, history, knowledgeRef.current, turnNumber
      );

      if (response.knowledgeUpdates) {
        let profile = knowledgeRef.current;
        for (const update of response.knowledgeUpdates) {
          profile = updateTopicFromDialogue(profile, update.topicId, update.confidenceDelta);
        }
        knowledgeRef.current = profile;
        saveKnowledgeProfile(profile);
      }

      setMessages(prev => [...prev, {
        id: `msg-ai-${turnNumber}`,
        role: 'assistant',
        content: response.message,
        choices: response.choices,
        isComplete: response.isComplete,
      }]);
      setTurnNumber(prev => prev + 1);

      if (response.isComplete) {
        setIsComplete(true);
        const profile = knowledgeRef.current;
        profile.totalDialogues += 1;
        profile.lastActiveDate = new Date().toISOString().slice(0, 10);
        saveKnowledgeProfile(profile);
      }
    } catch {
      setMessages(prev => [...prev, {
        id: `msg-error-${turnNumber}`,
        role: 'assistant',
        content: '通信エラー…ここまでの学びは保存されてるよ！',
        choices: [],
        isComplete: true,
      }]);
      setIsComplete(true);
    } finally {
      setIsLoading(false);
    }
  }, [card, messages, turnNumber, isComplete]);

  const handleClose = useCallback(() => {
    setMessages([]);
    setTurnNumber(0);
    setIsComplete(false);
    onClose();
  }, [onClose]);

  const lastAssistantChoices = messages.filter(m => m.role === 'assistant').pop()?.choices || [];

  // Hard limit: 10 turns = no more continue
  const canContinue = turnNumber < 10;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          <div className="absolute inset-0 bg-duo-bg/95 backdrop-blur-sm" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-14 pb-3">
            <h2 className="text-sm font-bold text-duo-text-muted">深掘りダイアログ</h2>
            <button
              onClick={handleClose}
              className="text-duo-text-muted hover:text-duo-text text-xl font-bold p-2"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="relative z-10 flex-1 overflow-y-auto px-5 pb-4 space-y-4"
          >
            {messages.map(msg => (
              <DialogueMessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-duo-text-muted text-sm py-2">
                <span className="animate-bounce">●</span>
                <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>●</span>
                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>●</span>
              </div>
            )}
          </div>

          {/* Choices / Continue / Close */}
          <div className="relative z-10 px-5 pb-8">
            {!isComplete && !isLoading && lastAssistantChoices.length > 0 && (
              <DialogueChoices choices={lastAssistantChoices} onSelect={handleChoice} />
            )}
            {isComplete && !isLoading && (
              <div className="flex flex-col gap-2">
                {canContinue && (
                  <DialogueChoices
                    choices={['もっと深掘りしたい！']}
                    onSelect={handleChoice}
                  />
                )}
                <button
                  onClick={handleClose}
                  className={`w-full py-3.5 text-base rounded-2xl font-bold ${
                    canContinue
                      ? 'bg-duo-bg-card border-2 border-duo-border text-duo-text-muted'
                      : 'btn-duo btn-duo-green'
                  }`}
                >
                  フィードに戻る
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
