import { Headphones } from 'lucide-react';
import { Avatar } from './Avatar';
import type { Member } from '../types';

export function MemberList({
  members,
  me,
  voiceMemberIds,
  onSelectMember,
}: {
  members: Member[];
  me: Member;
  voiceMemberIds: Set<string>;
  onSelectMember: (id: string) => void;
}) {
  const online = members.filter((member) => member.status === 'online');
  const away = members.filter((member) => member.status === 'away');
  const offline = members.filter((member) => member.status === 'offline');

  const groups = [
    { label: `Online — ${online.length}`, members: online },
    { label: `Away — ${away.length}`, members: away },
    { label: `Offline — ${offline.length}`, members: offline },
  ].filter((group) => group.members.length > 0);

  return (
    <aside
      aria-label="Members"
      className="hidden w-60 shrink-0 flex-col border-l border-line bg-[#f7fbff] xl:flex"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-line px-3">
        <div className="text-[13px] font-semibold text-slate-900">Members</div>
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200">
          {members.length}
        </span>
      </div>

      <div className="scroll-thin flex-1 overflow-y-auto px-2 py-3">
        {groups.map((group) => (
          <div key={group.label} className="mb-4">
            <div className="mb-1 px-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">{group.label}</div>
            <div className="space-y-0.5">
              {group.members.map((member) => {
                const isMe = member.id === me.id;
                const inVoice = voiceMemberIds.has(member.id);
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => onSelectMember(member.id)}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left transition hover:bg-blue-50"
                    title={member.name}
                  >
                    <Avatar member={member} size="sm" showStatus />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-[12px] font-medium text-slate-800">{member.name}</span>
                        {isMe && <span className="rounded bg-blue-100 px-1 text-[9px] font-bold text-blue-700">YOU</span>}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-muted">
                        {member.role === 'teacher' ? (
                          <>
                            <span className="rounded bg-blue-50 px-1 font-semibold text-blue-700">Teacher</span>
                            {inVoice && <Headphones className="h-2.5 w-2.5 text-emerald-500" />}
                          </>
                        ) : (
                          <>
                            <span>Student</span>
                            {inVoice && <Headphones className="h-2.5 w-2.5 text-emerald-500" />}
                          </>
                        )}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}