import { Home } from 'lucide-react';
import type { Workspace } from '../types';

export function ServerRail({
  workspaces,
  activeWorkspaceId,
  unreadByWorkspace,
  onSelect,
}: {
  workspaces: Workspace[];
  activeWorkspaceId: string;
  unreadByWorkspace: Record<string, number>;
  onSelect: (id: string) => void;
}) {
  return (
    <nav className="flex w-14 shrink-0 flex-col items-center gap-1.5 overflow-y-auto px-2 py-3 sm:w-[72px]" aria-label="Workspaces">
      <button
        type="button"
        onClick={() => onSelect(workspaces[0]?.id ?? '')}
        title="Home"
        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all ${
          activeWorkspaceId === workspaces[0]?.id
            ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
            : 'bg-white text-slate-500 shadow-sm ring-1 ring-slate-200 hover:bg-blue-50 hover:text-blue-600'
        }`}
      >
        <Home className="h-5 w-5" />
      </button>

      <div className="my-0.5 h-px w-7 bg-slate-200" />

      {workspaces.map((workspace) => {
        const active = workspace.id === activeWorkspaceId;
        const unread = unreadByWorkspace[workspace.id] ?? 0;
        return (
          <button
            key={workspace.id}
            type="button"
            onClick={() => onSelect(workspace.id)}
            title={`${workspace.name}${unread > 0 ? ` · ${unread} unread` : ''}`}
            aria-label={workspace.name}
            className={`group relative flex h-11 w-11 items-center justify-center rounded-2xl text-lg shadow-sm ring-1 transition-all ${
              active
                ? 'rounded-[14px] bg-blue-600 text-white ring-2 ring-blue-500 ring-offset-2 ring-offset-canvas'
                : 'bg-white text-slate-500 ring-slate-200 hover:bg-blue-50 hover:text-blue-600'
            }`}
          >
            <span aria-hidden>{workspace.emoji}</span>
            {unread > 0 && (
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-canvas bg-blue-600" />
            )}
            {active && (
              <span className="absolute -left-[9px] top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-blue-600" />
            )}
          </button>
        );
      })}

      <div className="mt-auto flex flex-col items-center gap-2 pb-1">
        <span className="rounded-full bg-white px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-slate-400 shadow-sm ring-1 ring-slate-200">
          Demo
        </span>
      </div>
    </nav>
  );
}