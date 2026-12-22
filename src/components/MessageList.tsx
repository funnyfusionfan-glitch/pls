import { useEffect, useRef, useState } from 'react';
import { Copy, FileText, MessageSquareText, SmilePlus } from 'lucide-react';
import { Avatar } from './Avatar';
import { getMember } from '../data/campusData';
import { cn } from '../utils';
import type { Channel, Member, Message } from '../types';

const REACTIONS = ['👍', '❤️', '🎉', '😮', '🙌', '🔥'];

function renderContent(content: string) {
  return content.split(/(@\w+)/g).map((part, index) =>
    part.startsWith('@') && part.length > 1 ? (
      <span key={index} className="rounded bg-blue-50 px-0.5 font-semibold text-blue-700">
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

function MessageRow({
  message,
  author,
  isMe,
  showHeader,
  highlighted,
  onToggleReaction,
  onCopy,
  onSelectAuthor,
}: {
  message: Message;
  author: Member;
  isMe: boolean;
  showHeader: boolean;
  highlighted: boolean;
  onToggleReaction: (messageId: string, emoji: string) => void;
  onCopy: (message: Message) => void;
  onSelectAuthor: (id: string) => void;
}) {
  const [pickerOpen, setPickerOpen] = useState(false);

  return (
    <div
      id={`message-${message.id}`}
      className={cn(
        'group relative rounded-xl px-2 py-1 transition',
        highlighted ? 'bg-blue-50/70 ring-1 ring-blue-200' : 'hover:bg-slate-50',
      )}
    >
      <div className="flex items-start gap-3">
        {showHeader ? (
          <div className="pt-0.5">
            <Avatar member={author} size="md" showStatus={author.id !== 'me'} />
          </div>
        ) : (
          <div className="w-10 shrink-0" />
        )}

        <div className="min-w-0 flex-1 py-0.5">
          {showHeader && (
            <div className="flex flex-wrap items-baseline gap-x-2">
              <button
                type="button"
                onClick={() => onSelectAuthor(author.id)}
                className="text-[13px] font-semibold text-slate-900 hover:text-blue-700 hover:underline"
              >
                {author.name}
              </button>
              {author.role === 'teacher' && (
                <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-blue-700">
                  Teacher
                </span>
              )}
              {isMe && (
                <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-blue-800">
                  You
                </span>
              )}
              <span className="text-[11px] text-slate-400">{message.time}</span>
            </div>
          )}

          <div className="whitespace-pre-wrap break-words text-[13px] leading-6 text-slate-700">
            {renderContent(message.content)}
          </div>

          {message.attachments?.map((attachment, index) =>
            attachment.kind === 'image' ? (
              <a
                key={`${message.id}-image-${index}`}
                href={attachment.src}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <img
                  src={attachment.src}
                  alt={attachment.alt}
                  loading="lazy"
                  className="max-h-80 max-w-full rounded-xl object-cover"
                />
              </a>
            ) : (
              <div
                key={`${message.id}-file-${index}`}
                className="mt-2 flex w-full max-w-md items-center gap-3 rounded-xl border border-slate-200 bg-mist p-2.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12px] font-semibold text-slate-800">{attachment.name}</div>
                  <div className="text-[11px] text-slate-400">{attachment.size} · File</div>
                </div>
              </div>
            ),
          )}

          {message.reactions && message.reactions.length > 0 && (
            <div className="mt-1 flex flex-wrap items-center gap-1">
              {message.reactions.map((reaction) => (
                <button
                  key={reaction.emoji}
                  type="button"
                  onClick={() => onToggleReaction(message.id, reaction.emoji)}
                  className={cn(
                    'flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] leading-5 transition',
                    reaction.mine
                      ? 'border-blue-300 bg-blue-50 text-blue-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50',
                  )}
                  aria-pressed={reaction.mine}
                >
                  <span className="text-[12px]">{reaction.emoji}</span>
                  <span className="font-medium">{reaction.count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        className={cn(
          'absolute right-2 -top-3 z-10 hidden items-center gap-0.5 rounded-md border border-slate-200 bg-white p-0.5 shadow-md transition',
          'group-hover:flex group-focus-within:flex',
        )}
      >
        <button
          type="button"
          onClick={() => setPickerOpen((value) => !value)}
          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Add reaction"
          aria-expanded={pickerOpen}
        >
          <SmilePlus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onCopy(message)}
          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Copy message"
        >
          <Copy className="h-3.5 w-3.5" />
        </button>
      </div>

      {pickerOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setPickerOpen(false)} />
          <div className="absolute right-2 top-7 z-50 animate-pop-in rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
            <div className="grid grid-cols-4 gap-0.5">
              {REACTIONS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => {
                    onToggleReaction(message.id, emoji);
                    setPickerOpen(false);
                  }}
                  className="rounded-lg px-1.5 py-1 text-base hover:bg-slate-100"
                  aria-label={`React with ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function MessageList({
  channel,
  me,
  typing,
  highlightId,
  onToggleReaction,
  onCopy,
  onSelectAuthor,
  onClearHighlight,
}: {
  channel: Channel;
  me: Member;
  typing: { authorId: string } | null;
  highlightId: string | null;
  onToggleReaction: (messageId: string, emoji: string) => void;
  onCopy: (message: Message) => void;
  onSelectAuthor: (id: string) => void;
  onClearHighlight: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const messages = channel.messages ?? [];

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'auto' });
  }, [channel.id]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 180;
    if (nearBottom) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [channel.messages?.length]);

  useEffect(() => {
    if (!highlightId) return;
    const el = document.getElementById(`message-${highlightId}`);
    if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const timer = window.setTimeout(onClearHighlight, 1800);
    return () => window.clearTimeout(timer);
  }, [highlightId, onClearHighlight]);

  const typingAuthor = typing ? getMember(typing.authorId) : null;

  return (
    <div ref={scrollRef} className="scroll-thin flex-1 overflow-y-auto bg-white">
      <div className="mx-auto flex min-h-full max-w-4xl flex-col px-3 py-4">
        {messages.length === 0 ? (
          <div className="flex flex-1 items-center justify-center py-20">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-50 text-blue-500">
                <MessageSquareText className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900">
                This is the start of #{channel.name}
              </h3>
              <p className="mt-1 text-[12px] text-muted">Say something to kick off the conversation.</p>
            </div>
          </div>
        ) : (
          messages.map((message, index) => {
            const previous = messages[index - 1];
            const showHeader =
              !previous ||
              previous.authorId !== message.authorId ||
              message.ts - previous.ts > 5 * 60_000 ||
              Boolean(previous.attachments?.length) ||
              Boolean(message.attachments?.length);
            const author = message.authorId === 'me' ? me : getMember(message.authorId);
            return (
              <MessageRow
                key={message.id}
                message={message}
                author={author}
                isMe={message.authorId === 'me'}
                showHeader={showHeader}
                highlighted={message.id === highlightId}
                onToggleReaction={onToggleReaction}
                onCopy={onCopy}
                onSelectAuthor={onSelectAuthor}
              />
            );
          })
        )}

        {typingAuthor && (
          <div className="flex items-center gap-2 px-2 py-2 pl-[52px]">
            <div className="flex h-4 items-end gap-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-typing" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-typing [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-typing [animation-delay:300ms]" />
            </div>
            <span className="text-[12px] text-muted">
              <span className="font-semibold text-slate-700">{typingAuthor.name}</span> is typing…
            </span>
          </div>
        )}

        <div className="h-2" />
      </div>
    </div>
  );
}