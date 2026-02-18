import type { DialogueMessage } from '../../types/feed';

export function DialogueMessageBubble({ message }: { message: DialogueMessage }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'bg-duo-blue text-white rounded-br-sm'
            : 'bg-duo-bg-card text-duo-text border border-duo-border rounded-bl-sm'
        }`}
      >
        {!isUser && (
          <div className="text-xs font-bold text-duo-green mb-1">投資脳コーチ</div>
        )}
        {message.content}
      </div>
    </div>
  );
}
