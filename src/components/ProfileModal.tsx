import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Avatar } from './Avatar';
import { cn } from '../utils';
import type { Member } from '../types';

export function ProfileModal({
  member,
  isMe,
  onClose,
}: {
  member: Member;
  isMe: boolean;
  onClose: () => void;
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
        aria-label={`${member.name} profile`}
        className="w-full max-w-sm animate-pop-in overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex h-24 items-end justify-center bg-gradient-to-br from-blue-100 via-blue-50 to-blue-100">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 rounded-full bg-white/80 p-1.5 text-slate-500 shadow-sm backdrop-blur transition hover:bg-white hover:text-slate-800"
            aria-label="Close profile"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col items-center px-6 -mt-8 text-center">
          <Avatar member={member} size="xl" showStatus />
          <h2 className="mt-3 text-base font-semibold text-slate-900">{member.name}</h2>
          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5">
            <span
              className={cn(
                'rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide',
                member.role === 'teacher' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600',
              )}
            >
              {member.role === 'teacher' ? 'Teacher' : 'Student'}
            </span>
            <span className="text-[10px] text-muted">
              {member.status === 'online'
                ? 'Online now'
                : member.status === 'away'
                  ? 'Away'
                  : 'Offline'}
            </span>
            {isMe && (
              <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-blue-800">
                You
              </span>
            )}
          </div>
          <p className="mt-3 text-[12px] leading-6 text-slate-600">{member.bio}</p>
          {isMe && (
            <p className="mt-3 w-full rounded-lg bg-mist px-3 py-2 text-[10px] leading-5 text-muted">
              Demo account. Switch your role from the profile menu at the bottom of the channel list to explore the teacher view.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}