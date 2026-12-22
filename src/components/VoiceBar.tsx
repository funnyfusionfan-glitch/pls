import { PhoneOff } from 'lucide-react';
import type { Channel } from '../types';

export function VoiceBar({ channel, onLeave }: { channel: Channel; onLeave: () => void }) {
  return (
    <div className="flex h-9 shrink-0 items-center gap-2 border-b border-emerald-100 bg-emerald-50 px-3 text-[11px] text-emerald-800">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
      </span>
      <span className="font-semibold">Voice</span>
      <span className="text-emerald-700/60">·</span>
      <span className="truncate font-medium">{channel.name}</span>
      <div className="flex-1" />
      <button
        type="button"
        onClick={onLeave}
        className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-emerald-800/80 transition hover:bg-emerald-100 hover:text-emerald-900"
      >
        <PhoneOff className="h-3 w-3" />
        Leave
      </button>
    </div>
  );
}