import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, CircleHelp, Lock, LogOut, RotateCcw } from 'lucide-react';
import { Avatar } from './Avatar';
import { cn } from '../utils';
import type { Channel, Member, Role, Workspace } from '../types';

export function ChannelSidebar({
  workspace,
  channels,
  activeChannelId,
  joinedVoiceId,
  onlineCount,
  me,
  onSelectChannel,
  onSwitchRole,
  onOpenHelp,
  onReset,
  onSignOut,
}: {
  workspace: Workspace;
  channels: Channel[];
  activeChannelId: string;
  joinedVoiceId: string | null;
  onlineCount: number;
  me: Member;
  onSelectChannel: (id: string) => void;
  onSwitchRole: (role: Role) => void;
  onOpenHelp: () => void;
  onReset: () => void;
  onSignOut: () => void;
}) {
  const categories: Channel['category'][] = ['Text channels', 'Voice channels'];

  return (
    <aside className="flex w-[232px] shrink-0 flex-col bg-white xl:w-[264px]">
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-line px-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-base" aria-hidden>
          {workspace.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold text-slate-900">{workspace.name}</div>
          <div className="text-[10px] text-muted">
            {onlineCount} online · students & teachers
          </div>
        </div>
      </div>

      <div className="scroll-thin flex-1 overflow-y-auto px-2 py-3">
        {categories.map((category) => {
          const list = channels.filter((channel) => channel.category === category);
          if (list.length === 0) return null;
          return (
            <div key={category} className="mb-4">
              <div className="mb-1 flex h-5 items-center px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {category}
              </div>
              <div className="space-y-0.5">
                {list.map((channel) => {
                  const active = channel.id === activeChannelId;
                  const joined = channel.type === 'voice' && joinedVoiceId === channel.id;
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => onSelectChannel(channel.id)}
                      title={channel.topic ?? channel.name}
                      className={cn(
                        'group flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-[13px] font-medium transition',
                        active
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                      )}
                    >
                      {channel.type === 'voice' ? (
                        <span
                          className={cn(
                            'flex h-4 w-4 shrink-0 items-center justify-center',
                            joined ? 'text-emerald-500' : active ? 'text-blue-500' : 'text-slate-400 group-hover:text-slate-500',
                          )}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                            <path d="M3 10v4c0 1.7 1.3 3 3 3h1l3 3V7L7 10H4c-1.7 0-3 1.3-3 3Z" />
                            <path d="M14 8.5a5 5 0 0 1 0 7" />
                            <path d="M17 5.5a9 9 0 0 1 0 13" />
                          </svg>
                        </span>
                      ) : (
                        <span
                          className={cn(
                            'flex h-4 w-4 shrink-0 items-center justify-center',
                            active ? 'text-blue-500' : 'text-slate-400 group-hover:text-slate-500',
                          )}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                            <path d="M5 5v14M19 5v14M3 9h18M3 15h18" />
                          </svg>
                        </span>
                      )}
                      <span className="min-w-0 flex-1 truncate">{channel.name}</span>
                      {channel.staffOnly && <Lock className="h-3 w-3 shrink-0 text-slate-400" />}
                      {joined && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />}
                      {channel.unread ? (
                        <span className="shrink-0 rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white">
                          {channel.unread > 99 ? '99+' : channel.unread}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <UserProfile
        me={me}
        onSwitchRole={onSwitchRole}
        onOpenHelp={onOpenHelp}
        onReset={onReset}
        onSignOut={onSignOut}
      />
    </aside>
  );
}

function UserProfile({
  me,
  onSwitchRole,
  onOpenHelp,
  onReset,
  onSignOut,
}: {
  me: Member;
  onSwitchRole: (role: Role) => void;
  onOpenHelp: () => void;
  onReset: () => void;
  onSignOut: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  return (
    <div ref={ref} className="relative border-t border-line bg-mist p-2">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center gap-2 rounded-lg px-1.5 py-1.5 text-left hover:bg-white"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <div className="relative">
          <Avatar member={me} size="sm" showStatus />
          {open && <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-blue-500 ring-2 ring-white" />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold text-slate-900">{me.name}</div>
          <div className="text-[10px] text-muted">
            {me.role === 'teacher' ? 'Teacher' : 'Student'} · {me.status}
          </div>
        </div>
        <ChevronDown className={cn('h-3.5 w-3.5 text-slate-400 transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute bottom-14 left-2 right-2 z-50 animate-pop-in overflow-hidden rounded-xl border border-line bg-white p-1.5 shadow-xl"
        >
          <div className="px-2 pb-1 pt-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400">Demo role</div>
          <div className="grid grid-cols-2 gap-1">
            {(['student', 'teacher'] as const).map((next) => (
              <button
                key={next}
                type="button"
                role="menuitemradio"
                aria-checked={me.role === next}
                onClick={() => {
                  onSwitchRole(next);
                  setOpen(false);
                }}
                className={cn(
                  'flex items-center justify-between rounded-lg px-2 py-1.5 text-[12px] font-medium capitalize',
                  me.role === next ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50',
                )}
              >
                {next}
                {me.role === next && <Check className="h-3.5 w-3.5" />}
              </button>
            ))}
          </div>

          <div className="my-1 h-px bg-slate-100" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onOpenHelp();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-slate-600 hover:bg-slate-50"
          >
            <CircleHelp className="h-3.5 w-3.5 text-slate-400" />
            Help & shortcuts
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onReset();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-400" />
            Reset demo data
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onSignOut();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-slate-500 hover:bg-slate-50"
          >
            <LogOut className="h-3.5 w-3.5 text-slate-400" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}