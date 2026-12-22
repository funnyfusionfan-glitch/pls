import type { Attachment, Channel, Member, Message, Reaction, Workspace } from '../types';

const API_BASE = import.meta.env.DEV ? 'http://localhost:8787' : '';

async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API ${path} failed: ${res.status} ${text}`);
  }
  return res.json();
}

export function mapWorkspaceRow(row: any): Workspace {
  const members: Record<string, Member> = {};
  (row.members ?? []).forEach((m: any) => {
    members[m.id] = mapMemberRow(m);
  });

  return {
    id: row.id,
    name: row.name,
    emoji: row.emoji,
    hue: row.hue,
    memberIds: (row.members ?? []).map((m: any) => m.id),
    members,
    channels: (row.channels ?? []).map((ch: any) => ({
      id: ch.id,
      name: ch.name,
      type: ch.type,
      topic: ch.topic,
      category: ch.category,
      unread: ch.unread ?? 0,
      staffOnly: Boolean(ch.staff_only),
      voiceMemberIds: (row.voice_members ?? [])
        .filter((vm: any) => vm.channel_id === ch.id)
        .map((vm: any) => vm.member_id),
    })),
  };
}

export function mapMemberRow(row: any): Member {
  return {
    id: row.id,
    name: row.name,
    role: row.role,
    status: row.status,
    hue: row.hue,
    bio: row.bio,
  };
}

export function mapMessageRow(row: any): Message {
  return {
    id: row.id,
    authorId: row.author_id,
    content: row.content,
    time: row.time,
    ts: row.ts,
    attachments: (row.attachments ?? []).map((a: any) => ({
      kind: a.kind,
      src: a.src,
      alt: a.alt ?? a.name,
      name: a.name,
    })),
    reactions: (row.reactions ?? []).map((r: any) => ({
      emoji: r.emoji,
      count: r.count,
      mine: Boolean(r.mine),
    })),
  };
}

export const campusApi = {
  // Workspaces
  listWorkspaces: () => api<Workspace[]>('/api/workspaces'),
  getWorkspace: (id: string) => api<Workspace>(`/api/workspaces/${id}`),
  listChannels: (workspaceId: string) => api<Channel[]>(`/api/workspaces/${workspaceId}/channels`),
  listMembers: (workspaceId: string) => api<Member[]>(`/api/workspaces/${workspaceId}/members`),

  // Messages
  listMessages: (channelId: string) => api<Message[]>(`/api/channels/${channelId}/messages`),
  createMessage: (channelId: string, body: { authorId: string; content: string; attachments?: Attachment[] }) =>
    api<Message>(`/api/channels/${channelId}/messages`, { method: 'POST', body: JSON.stringify(body) }),
  toggleReaction: (messageId: string, body: { emoji: string; memberId: string }) =>
    api<{ action: 'added' | 'removed' }>(`/api/messages/${messageId}/reactions`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  // Voice
  getVoiceMembers: (channelId: string) => api<string[]>(`/api/voice/${channelId}`),
  joinVoice: (channelId: string, memberId: string) =>
    api<{ ok: boolean }>(`/api/voice/${channelId}/join`, { method: 'POST', body: JSON.stringify({ memberId }) }),
  leaveVoice: (channelId: string, memberId: string) =>
    api<{ ok: boolean }>(`/api/voice/${channelId}/leave`, { method: 'POST', body: JSON.stringify({ memberId }) }),

  // Search
  searchMessages: (workspaceId: string, q: string) =>
    api<Array<{ id: string; channel_id: string; content: string; time: string; channel_name: string; author_name: string; author_role: string }>>(
      `/api/workspaces/${workspaceId}/search?q=${encodeURIComponent(q)}`
    ),
};