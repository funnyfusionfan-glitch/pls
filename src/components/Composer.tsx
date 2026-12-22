import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { FileText, Image as ImageIcon, Plus, Send, Smile, X } from 'lucide-react';
import type { Attachment, Channel } from '../types';
import { cn, formatFileSize } from '../utils';

const EMOJIS = [
  '😀',
  '😄',
  '😅',
  '😊',
  '😍',
  '🤔',
  '🙌',
  '👏',
  '🔥',
  '🎉',
  '❤️',
  '👍',
  '👀',
  '📚',
  '🤖',
  '🧪',
  '🚀',
  '💡',
  '✅',
  '❌',
  '❓',
  '📅',
  '🎵',
  '🌱',
];

export function Composer({
  channel,
  onSend,
}: {
  channel: Channel;
  onSend: (text: string, attachment?: Attachment) => void;
}) {
  const [text, setText] = useState('');
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const emojiRef = useRef<HTMLDivElement>(null);
  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    setText('');
    removeAttachment();
    setEmojiOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channel.id]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [text]);

  useEffect(() => {
    if (!emojiOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!emojiRef.current?.contains(event.target as Node)) setEmojiOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [emojiOpen]);

  function removeAttachment() {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setAttachment(null);
    setPreviewSrc(null);
  }

  function resetAttachment() {
    setAttachment(null);
    setPreviewSrc(null);
    previewUrlRef.current = null;
  }

  function handleFile(file: File | null | undefined) {
    if (!file) return;
    if (file.type.startsWith('image/')) {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
      const url = URL.createObjectURL(file);
      previewUrlRef.current = url;
      setPreviewSrc(url);
      setAttachment({ kind: 'image', src: url, alt: file.name, name: file.name });
    } else {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
      setPreviewSrc(null);
      setAttachment({ kind: 'file', name: file.name, size: formatFileSize(file.size) });
    }
    if (fileRef.current) fileRef.current.value = '';
  }

  function submit() {
    const content = text.trim();
    if (!content && !attachment) return;
    onSend(content, attachment ?? undefined);
    setText('');
    resetAttachment();
    setEmojiOpen(false);
    requestAnimationFrame(() => textareaRef.current?.focus());
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  }

  const disabled = !text.trim() && !attachment;

  return (
    <div className="shrink-0 border-t border-line bg-white p-3">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
          {(attachment || previewSrc) && (
            <div className="mb-2 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5">
              {previewSrc ? (
                <img src={previewSrc} alt="" className="h-12 w-12 rounded-md object-cover" />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                  <FileText className="h-5 w-5" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="truncate text-[11px] font-semibold text-slate-800">{attachment?.name}</div>
                <div className="text-[10px] text-slate-400">
                  {attachment?.kind === 'image' ? 'Image · attached to message' : attachment?.size}
                </div>
              </div>
              <button
                type="button"
                onClick={removeAttachment}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Remove attachment"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <textarea
            ref={textareaRef}
            rows={1}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message #${channel.name}`}
            className="max-h-40 w-full resize-none bg-transparent px-1.5 py-1 text-[13px] leading-6 text-slate-800 placeholder:text-slate-400 focus:outline-none"
            aria-label={`Message #${channel.name}`}
          />

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-blue-600"
              aria-label="Attach file or image"
              title="Attach file or image"
            >
              <Plus className="h-4 w-4" />
            </button>
            <input
              ref={fileRef}
              type="file"
              className="hidden"
              accept="image/*,.pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.gif"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />
            <div className="relative" ref={emojiRef}>
              <button
                type="button"
                onClick={() => setEmojiOpen((value) => !value)}
                className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-blue-600"
                aria-label="Insert emoji"
                aria-expanded={emojiOpen}
              >
                <Smile className="h-4 w-4" />
              </button>
              {emojiOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setEmojiOpen(false)} />
                  <div className="absolute bottom-10 left-0 z-40 w-[268px] animate-pop-in rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                    <div className="mb-1 flex items-center gap-1 px-1 pb-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      <Smile className="h-3 w-3" /> Quick emojis
                    </div>
                    <div className="grid grid-cols-8 gap-0.5">
                      {EMOJIS.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => setText((value) => value + emoji)}
                          className="rounded-lg px-1 py-1 text-base leading-6 hover:bg-slate-100"
                          aria-label={`Insert ${emoji}`}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex-1" />

            <div className="hidden items-center gap-1.5 pr-1 text-[10px] text-slate-400 sm:flex">
              <ImageIcon className="h-3 w-3" />
              Enter to send · Shift + Enter for a new line
            </div>

            <button
              type="button"
              onClick={submit}
              disabled={disabled}
              className={cn(
                'ml-1 flex h-8 w-8 items-center justify-center rounded-full transition',
                disabled
                  ? 'cursor-not-allowed bg-slate-100 text-slate-300'
                  : 'bg-blue-600 text-white shadow-sm hover:bg-blue-700 active:scale-95',
              )}
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}