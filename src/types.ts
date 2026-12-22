export type Role = 'student' | 'teacher';

export type Status = 'online' | 'away' | 'offline';

export type Member = {
  id: string;
  name: string;
  role: Role;
  status: Status;
  hue: number;
  bio: string;
};

export type Attachment =
  | {
      kind: 'image';
      src: string;
      alt: string;
      name: string;
    }
  | {
      kind: 'file';
      name: string;
      size: string;
    };

export type Reaction = {
  emoji: string;
  count: number;
  mine: boolean;
};

export type Message = {
  id: string;
  authorId: string;
  content: string;
  time: string;
  ts: number;
  attachments?: Attachment[];
  reactions?: Reaction[];
};

export type Channel = {
  id: string;
  name: string;
  type: 'text' | 'voice';
  topic?: string;
  category: 'Text channels' | 'Voice channels';
  unread?: number;
  staffOnly?: boolean;
  messages?: Message[];
  voiceMemberIds?: string[];
};

export type Workspace = {
  id: string;
  name: string;
  emoji: string;
  hue: number;
  memberIds: string[];
  members?: Record<string, Member>;
  channels: Channel[];
};

export type SearchResult = {
  message: Message;
  channel: Channel;
};