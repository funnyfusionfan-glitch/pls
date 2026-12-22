import type { Member } from '../types';
import { initials } from '../utils';

export function Avatar({
  member,
  size = 'md',
  showStatus = false,
}: {
  member: Member;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
}) {
  const sizes = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-20 w-20 text-2xl',
  } as const;

  const statusColors = {
    online: 'bg-emerald-500',
    away: 'bg-amber-400',
    offline: 'bg-slate-300',
  } as const;

  return (
    <div className={`relative shrink-0 ${sizes[size]}`}>
      <div
        className="flex h-full w-full items-center justify-center rounded-full font-semibold text-white shadow-sm"
        style={{ backgroundImage: `linear-gradient(135deg, hsl(${member.hue} 72% 62%), hsl(${(member.hue + 42) % 360} 68% 48%))` }}
        aria-hidden
      >
        {initials(member.name)}
      </div>
      {showStatus && (
        <span
          className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-white ${statusColors[member.status]}`}
        />
      )}
    </div>
  );
}