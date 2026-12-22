import { Headphones, HelpCircle, Lock, Menu, Search, Users } from 'lucide-react';
import { getMember } from '../data/campusData';
import type { Channel, SearchResult } from '../types';

export function ChatHeader({
  channel,
  memberCount,
  search,
  results,
  onSearchChange,
  onJump,
  onHelp,
  onMenuClick,
}: {
  channel: Channel;
  memberCount: number;
  search: string;
  results: SearchResult[];
  onSearchChange: (value: string) => void;
  onJump: (channelId: string, messageId: string) => void;
  onHelp: () => void;
  onMenuClick: () => void;
}) {
  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center gap-2 border-b border-line bg-white/90 px-3 backdrop-blur">
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 lg:hidden"
        aria-label="Open channels"
      >
        <Menu className="h-4 w-4" />
      </button>

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        {channel.type === 'voice' ? (
          <Headphones className="h-4 w-4" />
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <path d="M5 5v14M19 5v14M3 9h18M3 15h18" />
          </svg>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <h1 className="truncate text-[15px] font-semibold text-slate-900">{channel.name}</h1>
          {channel.staffOnly && <Lock className="h-3 w-3 shrink-0 text-slate-400" />}
        </div>
        <p className="truncate text-[11px] text-muted">{channel.topic}</p>
      </div>

      <span className="hidden items-center gap-1 rounded-md bg-slate-50 px-2 py-1 text-[10px] text-slate-500 ring-1 ring-slate-200 md:flex">
        <Users className="h-3 w-3" />
        {memberCount} members
      </span>

      <div className="relative hidden sm:block">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          id="search-input"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && results.length > 0) {
              onJump(results[0].channel.id, results[0].message.id);
            }
            if (event.key === 'Escape') onSearchChange('');
          }}
          placeholder="Search messages"
          className="h-8 w-52 rounded-lg border border-slate-200 bg-mist pl-8 pr-14 text-[11px] text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 lg:w-64"
          aria-label="Search messages"
        />
        <kbd className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1 py-0.5 text-[9px] font-medium text-slate-400">
          ⌘K
        </kbd>
      </div>

      <button
        type="button"
        onClick={onHelp}
        className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        aria-label="Help and shortcuts"
        title="Help & shortcuts"
      >
        <HelpCircle className="h-4 w-4" />
      </button>

      {search.trim() && (
        <div className="absolute right-3 top-[calc(100%+4px)] z-50 w-[360px] max-w-[calc(100vw-2rem)] animate-pop-in overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Search results · {results.length}
            </span>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="text-[10px] font-medium text-blue-600 hover:underline"
            >
              Clear
            </button>
          </div>
          {results.length === 0 ? (
            <div className="px-3 py-8 text-center">
              <p className="text-[12px] font-medium text-slate-700">No messages found</p>
              <p className="mt-1 text-[11px] text-muted">Try a keyword, a name, or a class.</p>
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto p-1">
              {results.map(({ message, channel: channelMatch }) => {
                const author = getMember(message.authorId);
                return (
                  <button
                    key={message.id}
                    type="button"
                    onClick={() => onJump(channelMatch.id, message.id)}
                    className="flex w-full flex-col gap-0.5 rounded-lg px-2 py-2 text-left transition hover:bg-blue-50"
                  >
                    <div className="flex items-center gap-1.5 text-[11px]">
                      <span className="font-semibold text-slate-800">{author.name}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-blue-600">#{channelMatch.name}</span>
                      <span className="ml-auto text-slate-400">{message.time}</span>
                    </div>
                    <p className="truncate text-[12px] text-slate-600">{message.content}</p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </header>
  );
}