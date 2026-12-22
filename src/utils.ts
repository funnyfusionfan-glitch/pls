import type { Reaction } from './types';

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function initials(name: string): string {
  const words = name
    .split(/\s+/)
    .filter((word) => word && !/^(ms|mrs|mr|dr)\.?$/i.test(word));
  const first = words[0]?.[0] ?? '';
  const second = words[1]?.[0] ?? '';
  return `${first}${second}`.toUpperCase() || '?';
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function updateReactions(reactions: Reaction[], emoji: string): Reaction[] {
  const existing = reactions.find((reaction) => reaction.emoji === emoji);
  if (existing) {
    if (existing.mine) {
      const count = existing.count - 1;
      return count > 0
        ? reactions.map((reaction) => (reaction.emoji === emoji ? { ...reaction, count } : reaction))
        : reactions.filter((reaction) => reaction.emoji !== emoji);
    }
    return reactions.map((reaction) =>
      reaction.emoji === emoji ? { ...reaction, count: reaction.count + 1, mine: true } : reaction,
    );
  }
  return [...reactions, { emoji, count: 1, mine: true }];
}