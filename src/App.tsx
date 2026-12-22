import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ChatHeader } from './components/ChatHeader';
import { ChannelSidebar } from './components/ChannelSidebar';
import { Composer } from './components/Composer';
import { HelpModal } from './components/HelpModal';
import { MemberList } from './components/MemberList';
import { MessageList } from './components/MessageList';
import { ProfileModal } from './components/ProfileModal';
import { ServerRail } from './components/ServerRail';
import { Toast } from './components/Toast';
import { VoiceBar } from './components/VoiceBar';
import { VoiceView } from './components/VoiceView';
import { INITIAL_WORKSPACES, ME_BASE, cloneWorkspaces, getMember } from './data/campusData';
import { updateReactions } from './utils';
import type { Attachment, Member, Message, Role, SearchResult, Workspace } from './types';

const AUTO_REPLIES: Record<string, { authorId: string; content: string }> = {
  'math-101': {
    authorId: 'teacher',
    content: 'Good question! Try isolating the variable on both sides first, then check your factoring. I’ll post the full steps in a minute.',
  },
  'physics-lab': {
    authorId: 'teacher',
    content: 'Great observation — check the units before you plug anything in. 🙂',
  },
  general: {
    authorId: 'maya',
    content: 'Same here! I’m happy to help. What part is giving you trouble?',
  },
  'quiet-study': {
    authorId: 'priya',
    content: 'Good luck! I’m right here if you need a stretch break.',
  },
  projects: {
    authorId: 'leo',
    content: 'Nice — can you share the error message or the current reading? That’ll narrow it down.',
  },
  questions: {
    authorId: 'leo',
    content: 'Start with the simplest example, then add one piece at a time. What are you trying to build?',
  },
  'book-club': {
    authorId: 'priya',
    content: 'I’d love to hear that! What’s the best line so far?',
  },
};

const AUTO_REPLY_PATTERN = /\?|help|anyone|stuck|confus|suggest|ideas|recommend/i;

export default function App() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>(() => cloneWorkspaces());
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(INITIAL_WORKSPACES[0].id);
  const [activeChannelId, setActiveChannelId] = useState(INITIAL_WORKSPACES[0].channels[0].id);
  const [role, setRole] = useState<Role>('student');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [voiceChannelId, setVoiceChannelId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [typing, setTyping] = useState<{ channelId: string; authorId: string } | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const replyTimers = useRef<number[]>([]);
  const toastTimer = useRef<number | null>(null);

  const workspace = useMemo(
    () => workspaces.find((item) => item.id === activeWorkspaceId) ?? workspaces[0],
    [workspaces, activeWorkspaceId],
  );

  const visibleChannels = useMemo(
    () => workspace.channels.filter((channel) => role === 'teacher' || !channel.staffOnly),
    [workspace, role],
  );

  const activeChannel =
    visibleChannels.find((channel) => channel.id === activeChannelId) ??
    visibleChannels[0] ??
    workspace.channels[0];

  const me = useMemo<Member>(() => ({ ...ME_BASE, role }), [role]);

  const voiceChannel = voiceChannelId
    ? workspace.channels.find((channel) => channel.id === voiceChannelId) ?? null
    : null;

  const voiceMemberSet = useMemo(() => {
    const ids = new Set<string>();
    if (voiceChannel) {
      (voiceChannel.voiceMemberIds ?? []).forEach((id) => ids.add(id));
      ids.add('me');
    }
    return ids;
  }, [voiceChannel]);

  const displayMembers = useMemo(
    () => workspace.memberIds.map((id) => (id === 'me' ? me : getMember(id))),
    [workspace, me],
  );

  const onlineCount = workspace.memberIds.filter((id) => getMember(id).status === 'online').length;

  const unreadByWorkspace = useMemo(
    () =>
      Object.fromEntries(
        workspaces.map((item) => [
          item.id,
          item.channels.reduce((total, channel) => total + (channel.unread ?? 0), 0),
        ]),
      ),
    [workspaces],
  );

  const results = useMemo<SearchResult[]>(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];
    const found: SearchResult[] = [];
    for (const channel of workspace.channels) {
      if (channel.type !== 'text') continue;
      if (channel.staffOnly && role === 'student') continue;
      for (const message of channel.messages ?? []) {
        if (message.content.toLowerCase().includes(query)) found.push({ message, channel });
      }
    }
    return found.slice(0, 8);
  }, [search, workspace, role]);

  const activeTyping =
    typing && typing.channelId === activeChannel?.id && typing.authorId !== 'me' ? typing : null;

  useEffect(() => {
    if (role !== 'student') return;
    const current = workspace.channels.find((channel) => channel.id === activeChannelId);
    if (current?.staffOnly) {
      const fallback = workspace.channels.find((channel) => !channel.staffOnly);
      if (fallback) setActiveChannelId(fallback.id);
    }
  }, [role, workspace.channels, activeChannelId]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.getElementById('search-input')?.focus();
      }
      if (event.key === 'Escape') setSidebarOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      replyTimers.current.forEach((timer) => window.clearTimeout(timer));
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const addMessage = useCallback(
    (channelId: string, message: Message) => {
      setWorkspaces((current) =>
        current.map((item) =>
          item.id !== workspace.id
            ? item
            : {
                ...item,
                channels: item.channels.map((channel) =>
                  channel.id === channelId
                    ? { ...channel, messages: [...(channel.messages ?? []), message], unread: 0 }
                    : channel,
                ),
              },
        ),
      );
    },
    [workspace.id],
  );

  const scheduleReply = (channelId: string, text: string) => {
    if (role !== 'student' || !AUTO_REPLY_PATTERN.test(text)) return;
    const reply = AUTO_REPLIES[channelId];
    if (!reply) return;
    setTyping({ channelId, authorId: reply.authorId });
    const timer = window.setTimeout(() => {
      replyTimers.current = replyTimers.current.filter((value) => value !== timer);
      setTyping((current) => (current?.channelId === channelId ? null : current));
      addMessage(
        channelId,
        {
          id: `reply-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          authorId: reply.authorId,
          content: reply.content,
          time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
          ts: Date.now(),
        },
      );
    }, 1800);
    replyTimers.current.push(timer);
  };

  const sendMessage = (text: string, attachment?: Attachment) => {
    if (!activeChannel || activeChannel.type !== 'text') return;
    addMessage(activeChannel.id, {
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      authorId: 'me',
      content: text,
      time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      ts: Date.now(),
      attachments: attachment ? [attachment] : undefined,
    });
    setSearch('');
    setHighlightId(null);
    scheduleReply(activeChannel.id, text);
  };

  const toggleReaction = useCallback(
    (channelId: string, messageId: string, emoji: string) => {
      setWorkspaces((current) =>
        current.map((item) =>
          item.id !== workspace.id
            ? item
            : {
                ...item,
                channels: item.channels.map((channel) =>
                  channel.id !== channelId
                    ? channel
                    : {
                        ...channel,
                        messages: (channel.messages ?? []).map((message) =>
                          message.id === messageId
                            ? { ...message, reactions: updateReactions(message.reactions ?? [], emoji) }
                            : message,
                        ),
                      },
                ),
              },
        ),
      );
    },
    [workspace.id],
  );

  const copyMessage = useCallback(
    async (message: Message) => {
      try {
        await navigator.clipboard.writeText(message.content);
        showToast('Message copied to clipboard');
      } catch {
        showToast('Clipboard isn’t available in this demo');
      }
    },
    [showToast],
  );

  const selectWorkspace = (id: string) => {
    if (id === activeWorkspaceId) {
      setSidebarOpen(false);
      return;
    }
    const next = workspaces.find((item) => item.id === id) ?? workspace;
    setActiveWorkspaceId(id);
    setActiveChannelId(
      next.channels.find((channel) => role === 'teacher' || !channel.staffOnly)?.id ?? next.channels[0].id,
    );
    setVoiceChannelId(null);
    setSearch('');
    setHighlightId(null);
    setSidebarOpen(false);
  };

  const selectChannel = (id: string) => {
    const channel = workspace.channels.find((item) => item.id === id);
    if (!channel) return;
    setActiveChannelId(id);
    if (channel.type === 'voice') setVoiceChannelId(id);
    setSearch('');
    setHighlightId(null);
    setSidebarOpen(false);
    if (channel.unread) {
      setWorkspaces((current) =>
        current.map((item) =>
          item.id !== workspace.id
            ? item
            : {
                ...item,
                channels: item.channels.map((itemChannel) =>
                  itemChannel.id === id ? { ...itemChannel, unread: 0 } : itemChannel,
                ),
              },
        ),
      );
    }
  };

  const switchRole = (next: Role) => {
    setRole(next);
    showToast(next === 'teacher' ? 'Teacher view on — office hours is now visible.' : 'Student view restored.');
  };

  const joinVoice = (channelId: string) => {
    const channel = workspace.channels.find((item) => item.id === channelId);
    setVoiceChannelId(channelId);
    setActiveChannelId(channelId);
    setSidebarOpen(false);
    if (channel) showToast(`Connected to ${channel.name}`);
  };

  const leaveVoice = () => {
    setVoiceChannelId(null);
    showToast('Left the voice channel.');
  };

  const jumpToMessage = useCallback(
    (channelId: string, messageId: string) => {
      setActiveWorkspaceId(workspace.id);
      setActiveChannelId(channelId);
      setSearch('');
      setHighlightId(messageId);
      setSidebarOpen(false);
    },
    [workspace.id],
  );

  const clearHighlight = useCallback(() => setHighlightId(null), []);

  const resetDemo = useCallback(() => {
    replyTimers.current.forEach((timer) => window.clearTimeout(timer));
    replyTimers.current = [];
    setWorkspaces(cloneWorkspaces());
    setActiveWorkspaceId('maple-ridge');
    setActiveChannelId('general');
    setRole('student');
    setVoiceChannelId(null);
    setSearch('');
    setTyping(null);
    setHighlightId(null);
    setProfileId(null);
    setResetKey((value) => value + 1);
    showToast('Demo data restored to the starting point.');
  }, [showToast]);

  const profileMember = profileId ? (profileId === 'me' ? me : getMember(profileId)) : null;
  const isVoiceConnected = activeChannel.type === 'voice' && voiceChannel?.id === activeChannel.id;

  return (
    <div className="flex h-full w-full overflow-hidden bg-canvas text-ink">
      <ServerRail
        workspaces={workspaces}
        activeWorkspaceId={workspace.id}
        unreadByWorkspace={unreadByWorkspace}
        onSelect={selectWorkspace}
      />

      <div className="hidden lg:flex">
        <ChannelSidebar
          workspace={workspace}
          channels={visibleChannels}
          activeChannelId={activeChannel.id}
          joinedVoiceId={voiceChannel?.id ?? null}
          onlineCount={onlineCount}
          me={me}
          onSelectChannel={selectChannel}
          onSwitchRole={switchRole}
          onOpenHelp={() => setHelpOpen(true)}
          onReset={resetDemo}
          onSignOut={() => showToast('Demo only — nothing was signed out')}
        />
      </div>

      <main className="flex min-w-0 flex-1 flex-col bg-white">
        <ChatHeader
          channel={activeChannel}
          memberCount={workspace.memberIds.length}
          search={search}
          results={results}
          onSearchChange={setSearch}
          onJump={jumpToMessage}
          onHelp={() => setHelpOpen(true)}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {voiceChannel && activeChannel.type === 'text' && (
          <VoiceBar channel={voiceChannel} onLeave={leaveVoice} />
        )}

        {activeChannel.type === 'voice' ? (
          <VoiceView
            channel={activeChannel}
            me={me}
            voiceMemberIds={activeChannel.voiceMemberIds ?? []}
            connected={isVoiceConnected}
            onJoin={() => joinVoice(activeChannel.id)}
            onLeave={leaveVoice}
          />
        ) : (
          <>
            <MessageList
              channel={activeChannel}
              me={me}
              typing={activeTyping ? { authorId: activeTyping.authorId } : null}
              highlightId={highlightId}
              onToggleReaction={(messageId, emoji) => toggleReaction(activeChannel.id, messageId, emoji)}
              onCopy={copyMessage}
              onSelectAuthor={setProfileId}
              onClearHighlight={clearHighlight}
            />
            <Composer
              key={`${workspace.id}-${activeChannel.id}-${resetKey}`}
              channel={activeChannel}
              onSend={sendMessage}
            />
          </>
        )}
      </main>

      <MemberList
        members={displayMembers}
        me={me}
        voiceMemberIds={voiceMemberSet}
        onSelectMember={setProfileId}
      />

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-[312px] max-w-[92vw] shadow-2xl">
            <ServerRail
              workspaces={workspaces}
              activeWorkspaceId={workspace.id}
              unreadByWorkspace={unreadByWorkspace}
              onSelect={selectWorkspace}
            />
            <ChannelSidebar
              workspace={workspace}
              channels={visibleChannels}
              activeChannelId={activeChannel.id}
              joinedVoiceId={voiceChannel?.id ?? null}
              onlineCount={onlineCount}
              me={me}
              onSelectChannel={selectChannel}
              onSwitchRole={switchRole}
              onOpenHelp={() => {
                setHelpOpen(true);
                setSidebarOpen(false);
              }}
              onReset={() => {
                resetDemo();
                setSidebarOpen(false);
              }}
              onSignOut={() => {
                showToast('Demo only — nothing was signed out');
                setSidebarOpen(false);
              }}
            />
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-2 top-2 z-10 rounded-full bg-white/90 p-1.5 text-slate-500 shadow-md backdrop-blur transition hover:bg-white hover:text-slate-800"
              aria-label="Close channels"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {profileMember && (
        <ProfileModal member={profileMember} isMe={profileMember.id === 'me'} onClose={() => setProfileId(null)} />
      )}

      {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} onReset={resetDemo} />}

      {toast && <Toast message={toast} />}
    </div>
  );
}