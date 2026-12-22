import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';

type Bindings = {
  DB: D1Database;
};

type Variables = {
  // no custom variables needed
};

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>();

app.use('*', logger());
app.use('*', cors());
app.use('*', prettyJSON());

// Health check
app.get('/api/health', (c) => c.json({ ok: true }));

// List all workspaces
app.get('/api/workspaces', async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM workspaces ORDER BY name'
  ).all();
  return c.json(results);
});

// Get a single workspace with its channels and members
app.get('/api/workspaces/:id', async (c) => {
  const id = c.req.param('id');
  const workspace = await c.env.DB.prepare(
    'SELECT * FROM workspaces WHERE id = ?'
  ).bind(id).first();

  if (!workspace) return c.json({ error: 'Workspace not found' }, 404);

  const channels = await c.env.DB.prepare(
    'SELECT * FROM channels WHERE workspace_id = ? ORDER BY category, name'
  ).bind(id).all();

  const members = await c.env.DB.prepare(
    'SELECT * FROM members WHERE workspace_id = ? ORDER BY name'
  ).bind(id).all();

  const voiceMembers = await c.env.DB.prepare(
    `SELECT vm.channel_id, vm.member_id FROM voice_members vm
     JOIN members m ON m.id = vm.member_id
     WHERE m.workspace_id = ?`
  ).bind(id).all();

  return c.json({
    ...workspace,
    channels: channels.results,
    members: members.results,
    voice_members: voiceMembers.results,
  });
});

// Get all channels for a workspace
app.get('/api/workspaces/:workspaceId/channels', async (c) => {
  const workspaceId = c.req.param('workspaceId');
  const channels = await c.env.DB.prepare(
    'SELECT * FROM channels WHERE workspace_id = ? ORDER BY category, name'
  ).bind(workspaceId).all();
  return c.json(channels.results);
});

// Get messages for a channel
app.get('/api/channels/:channelId/messages', async (c) => {
  const channelId = c.req.param('channelId');
  const messages = await c.env.DB.prepare(
    `SELECT m.*, 
            mem.name as author_name, mem.role as author_role, mem.hue as author_hue
     FROM messages m
     JOIN members mem ON mem.id = m.author_id
     WHERE m.channel_id = ?
     ORDER BY m.ts ASC`
  ).bind(channelId).all();

  // Load attachments
  const attachments = await c.env.DB.prepare(
    'SELECT * FROM attachments ORDER BY id ASC'
  ).all();

  // Load reactions grouped by message
  const reactions = await c.env.DB.prepare(
    `SELECT r.message_id, r.emoji, COUNT(*) as count,
            SUM(CASE WHEN r.member_id = ? THEN 1 ELSE 0 END) > 0 as mine
     FROM reactions r
     GROUP BY r.message_id, r.emoji`
  ).all();

  const attByMessage: Record<string, any[]> = {};
  for (const att of (attachments.results as any[])) {
    if (!attByMessage[att.message_id]) attByMessage[att.message_id] = [];
    attByMessage[att.message_id].push(att);
  }

  const reactByMessage: Record<string, any[]> = {};
  for (const r of (reactions.results as any[])) {
    if (!reactByMessage[r.message_id]) reactByMessage[r.message_id] = [];
    reactByMessage[r.message_id].push({
      emoji: r.emoji,
      count: r.count,
      mine: Boolean(r.mine),
    });
  }

  const enriched = (messages.results as any[]).map((msg) => ({
    ...msg,
    author: {
      id: msg.author_id,
      name: msg.author_name,
      role: msg.author_role,
      hue: msg.author_hue,
    },
    attachments: attByMessage[msg.id] || [],
    reactions: reactByMessage[msg.id] || [],
  }));

  return c.json(enriched);
});

// Create a new message
app.post('/api/channels/:channelId/messages', async (c) => {
  const channelId = c.req.param('channelId');
  const body = await c.req.json<{ authorId: string; content: string; attachments?: any[] }>();

  const id = `msg-${crypto.randomUUID()}`;
  const now = Date.now();
  const time = new Date(now).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  await c.env.DB.prepare(
    `INSERT INTO messages (id, channel_id, author_id, content, time, ts)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).bind(id, channelId, body.authorId, body.content, time, now).run();

  if (body.attachments?.length) {
    for (const att of body.attachments) {
      await c.env.DB.prepare(
        `INSERT INTO attachments (message_id, kind, src, name, size, alt)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).bind(id, att.kind, att.src, att.name, att.size, att.alt).run();
    }
  }

  const message = await c.env.DB.prepare(
    `SELECT m.*, mem.name as author_name, mem.role as author_role, mem.hue as author_hue
     FROM messages m
     JOIN members mem ON mem.id = m.author_id
     WHERE m.id = ?`
  ).bind(id).first();

  if (!message) return c.json({ error: 'Message not found' }, 404);

  return c.json({ ...message, author: { id: message.author_id, name: message.author_name, role: message.author_role, hue: message.author_hue } });
});

// Add or remove a reaction
app.post('/api/messages/:messageId/reactions', async (c) => {
  const messageId = c.req.param('messageId');
  const body = await c.req.json<{ emoji: string; memberId: string }>();

  // Check if reaction already exists for this member
  const existing = await c.env.DB.prepare(
    'SELECT id FROM reactions WHERE message_id = ? AND emoji = ? AND member_id = ?'
  ).bind(messageId, body.emoji, body.memberId).first();

  if (existing) {
    // Remove reaction (toggle off)
    await c.env.DB.prepare(
      'DELETE FROM reactions WHERE message_id = ? AND emoji = ? AND member_id = ?'
    ).bind(messageId, body.emoji, body.memberId).run();
    return c.json({ action: 'removed' });
  } else {
    // Add reaction
    await c.env.DB.prepare(
      'INSERT INTO reactions (message_id, emoji, member_id) VALUES (?, ?, ?)'
    ).bind(messageId, body.emoji, body.memberId).run();
    return c.json({ action: 'added' });
  }
});

// Get all members for a workspace
app.get('/api/workspaces/:workspaceId/members', async (c) => {
  const workspaceId = c.req.param('workspaceId');
  const members = await c.env.DB.prepare(
    'SELECT * FROM members WHERE workspace_id = ? ORDER BY name'
  ).bind(workspaceId).all();
  return c.json(members.results);
});

// Get voice room state
app.get('/api/voice/:channelId', async (c) => {
  const channelId = c.req.param('channelId');
  const members = await c.env.DB.prepare(
    `SELECT m.* FROM voice_members vm
     JOIN members m ON m.id = vm.member_id
     WHERE vm.channel_id = ?`
  ).bind(channelId).all();
  return c.json(members.results);
});

// Join a voice room
app.post('/api/voice/:channelId/join', async (c) => {
  const channelId = c.req.param('channelId');
  const body = await c.req.json<{ memberId: string }>();

  await c.env.DB.prepare(
    'INSERT OR IGNORE INTO voice_members (channel_id, member_id) VALUES (?, ?)'
  ).bind(channelId, body.memberId).run();

  return c.json({ ok: true });
});

// Leave a voice room
app.post('/api/voice/:channelId/leave', async (c) => {
  const channelId = c.req.param('channelId');
  const body = await c.req.json<{ memberId: string }>();

  await c.env.DB.prepare(
    'DELETE FROM voice_members WHERE channel_id = ? AND member_id = ?'
  ).bind(channelId, body.memberId).run();

  return c.json({ ok: true });
});

// Search messages across a workspace
app.get('/api/workspaces/:workspaceId/search', async (c) => {
  const workspaceId = c.req.param('workspaceId');
  const q = c.req.query('q');
  if (!q) return c.json([]);

  const like = `%${q.toLowerCase()}%`;
  const results = await c.env.DB.prepare(
    `SELECT m.id, m.channel_id, m.author_id, m.content, m.time, m.ts,
            c.name as channel_name,
            mem.name as author_name, mem.role as author_role
     FROM messages m
     JOIN channels c ON c.id = m.channel_id
     JOIN members mem ON mem.id = m.author_id
     WHERE c.workspace_id = ? AND lower(m.content) LIKE ?
     ORDER BY m.ts DESC
     LIMIT 10`
  ).bind(workspaceId, like).all();

  return c.json(results.results);
});

export default app;