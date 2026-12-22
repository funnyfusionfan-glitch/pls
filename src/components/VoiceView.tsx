import { useState } from 'react';
import { Headphones, Mic, MicOff, PhoneOff, Volume2, VolumeX } from 'lucide-react';
import { Avatar } from './Avatar';
import { cn } from '../utils';
import { getMember } from '../data/campusData';
import type { Channel, Member } from '../types';

export function VoiceView({
  channel,
  me,
  voiceMemberIds,
  connected,
  onJoin,
  onLeave,
}: {
  channel: Channel;
  me: Member;
  voiceMemberIds: string[];
  connected: boolean;
  onJoin: () => void;
  onLeave: () => void;
}) {
  const [muted, setMuted] = useState(false);
  const [deafened, setDeafened] = useState(false);
  const participantIds = connected ? Array.from(new Set([...voiceMemberIds, me.id])) : voiceMemberIds;
  const participants = participantIds.map((id) => (id === me.id ? me : getMember(id)));

  if (!connected) {
    return (
      <div className="flex min-h-0 flex-1 flex-col bg-white">
        <div className="scroll-thin flex-1 overflow-y-auto">
          <div className="mx-auto flex min-h-full max-w-xl flex-col items-center justify-center px-6 py-12 text-center">
            <div className="flex h-20 w-20 animate-float items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-200">
              <Headphones className="h-9 w-9" />
            </div>
            <h2 className="mt-5 text-xl font-semibold text-slate-900">Join {channel.name}</h2>
            <p className="mt-1 max-w-sm text-[12px] leading-6 text-muted">
              {channel.topic ?? 'Voice room for the Maple Ridge community.'}
            </p>

            <div className="mt-6 w-full overflow-hidden rounded-2xl border border-slate-200 bg-mist">
              <div className="border-b border-slate-200 bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                In this room · {participants.length}
              </div>
              <div className="divide-y divide-slate-100">
                {participants.map((member) => (
                  <div key={member.id} className="flex items-center gap-3 px-4 py-2.5">
                    <Avatar member={member} size="sm" showStatus />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12px] font-medium text-slate-800">
                        {member.name}
                        {member.id === me.id && (
                          <span className="ml-2 rounded bg-blue-100 px-1 py-0.5 text-[9px] font-bold text-blue-700">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-muted">
                        {member.role === 'teacher' ? 'Teacher' : 'Student'}
                      </div>
                    </div>
                    {member.status === 'online' && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onJoin}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
            >
              <Headphones className="h-4 w-4" />
              Join voice
            </button>
            <p className="mt-3 text-[10px] text-slate-400">Demo voice room · no real audio is transmitted</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <div className="scroll-thin flex-1 overflow-y-auto">
        <div className="mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center px-6 py-8 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Connected
          </div>

          <h2 className="mt-4 text-xl font-semibold text-slate-900">You’re in {channel.name}</h2>
          <p className="mt-1 max-w-md text-[12px] leading-6 text-muted">{channel.topic}</p>

          <div className="mt-6 grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
            {participants.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-mist px-3 py-2.5 text-left"
              >
                <Avatar member={member} size="lg" showStatus />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-[12px] font-semibold text-slate-800">{member.name}</span>
                    {member.id === me.id && (
                      <span className="rounded bg-blue-100 px-1 text-[9px] font-bold text-blue-700">YOU</span>
                    )}
                  </div>
                  <div className="text-[10px] text-muted">
                    {member.role === 'teacher' ? 'Teacher' : 'Student'} · in voice
                  </div>
                </div>
                <Headphones className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              </div>
            ))}
          </div>

          <div className="mt-8 flex h-8 items-end justify-center gap-1" aria-hidden>
            {[0, 1, 2, 3, 4, 5, 6].map((index) => (
              <span
                key={index}
                style={{ height: '100%', animationDelay: `${index * 120}ms` }}
              />
            ))}
          </div>
          <p className="mt-2 text-[10px] text-slate-400">
            {deafened ? 'You’re deafened' : muted ? 'Microphone muted' : 'Simulated audio · live demo'}
          </p>
        </div>
      </div>

      <div className="shrink-0 border-t border-line bg-mist p-3">
        <div className="mx-auto flex max-w-md flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((value) => !value)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-3 py-2 text-[11px] font-semibold transition',
              muted
                ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50',
            )}
          >
            {muted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            {muted ? 'Unmute' : 'Mute'}
          </button>
          <button
            type="button"
            onClick={() => setDeafened((value) => !value)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-3 py-2 text-[11px] font-semibold transition',
              deafened
                ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50',
            )}
          >
            {deafened ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            {deafened ? 'Undeafen' : 'Deafen'}
          </button>
          <button
            type="button"
            onClick={onLeave}
            className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-2 text-[11px] font-semibold text-rose-600 ring-1 ring-rose-200 transition hover:bg-rose-100"
          >
            <PhoneOff className="h-4 w-4" />
            Leave
          </button>
        </div>
      </div>
    </div>
  );
}