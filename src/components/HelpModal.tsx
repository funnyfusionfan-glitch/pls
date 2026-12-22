import { useEffect } from 'react';
import { CircleHelp, Phone, RotateCcw, Search, Smartphone, Sparkles, UserRound, X } from 'lucide-react';
import { cn } from '../utils';

const FEATURES = [
  {
    icon: UserRound,
    title: 'Switch roles',
    text: 'Open the profile menu at the bottom of the channel list and toggle between Student and Teacher. The teacher view adds the staff-only office-hours channel.',
  },
  {
    icon: Search,
    title: 'Search messages',
    text: 'Use the search bar in the channel header or press ⌘K (Ctrl+K on Windows) to search every channel in the current workspace.',
  },
  {
    icon: Sparkles,
    title: 'React and copy',
    text: 'Hover any message to reveal the quick-reaction and copy buttons. Click a reaction chip to add or remove your own reaction.',
  },
  {
    icon: Phone,
    title: 'Voice rooms',
    text: 'Click a voice channel to join. The demo controls mute, deafen, and leave — no real audio is transmitted.',
  },
  {
    icon: Smartphone,
    title: 'Mobile layout',
    text: 'Tap the menu arrow to open the workspace and channel list. The member panel is hidden on smaller screens.',
  },
];

export function HelpModal({
  onClose,
  onReset,
}: {
  onClose: () => void;
  onReset: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="About Campus Connect"
        className="max-h-[85vh] w-full max-w-lg animate-pop-in overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center gap-2 border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <CircleHelp className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <h2 className="text-sm font-semibold text-slate-900">About Campus Connect</h2>
            <p className="text-[11px] text-muted">A demo hub for students and teachers.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close help"
          >
            <span className="sr-only">Close</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="space-y-4 px-5 py-4">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-[12px] font-semibold text-slate-900">{title}</h3>
                <p className="mt-0.5 text-[11px] leading-5 text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-5 mb-4 rounded-xl bg-mist p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Shortcuts</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[
              ['Enter', 'Send message'],
              ['Shift + Enter', 'New line'],
              ['⌘K / Ctrl+K', 'Search'],
              ['Esc', 'Close dialog'],
            ].map(([key, label]) => (
              <span key={key} className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-1.5 py-1 text-[10px] text-slate-600">
                <kbd className="font-semibold text-slate-800">{key}</kbd>
                <span className="text-slate-400">{label}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-4 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-semibold text-slate-500 transition hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset demo data
          </button>
          <button
            type="button"
            onClick={onClose}
            className={cn(
              'rounded-lg bg-blue-600 px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-blue-700',
            )}
          >
            Explore the app
          </button>
        </div>
      </div>
    </div>
  );
}