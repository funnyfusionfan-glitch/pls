import { Check } from 'lucide-react';

export function Toast({ message }: { message: string }) {
  return (
    <div className="fixed left-1/2 top-4 z-[70] -translate-x-1/2 animate-pop-in">
      <div className="flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-2 text-[11px] font-medium text-white shadow-xl">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-[9px] text-emerald-950">
          <Check className="h-3 w-3" />
        </span>
        {message}
      </div>
    </div>
  );
}