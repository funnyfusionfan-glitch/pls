# Campus Connect

A Discord-style chat app for students and teachers, built with React, TypeScript, and Tailwind CSS. The interface uses a light blue and white palette.

## Run it

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:3000).

## What’s inside

- **Workspaces** — Maple Ridge High, Robotics Lab, and the Library, each with its own channels and members.
- **Text channels** — realistic campus conversations with attachments, reactions, replies, unread badges, and a simulated classmate/teacher response when you ask a question.
- **Voice rooms** — join a demo voice room, toggle mute/deafen, and leave. No real audio is sent.
- **Roles** — switch between Student and Teacher from the profile menu at the bottom of the channel list. Teacher view adds the staff-only `#office-hours` channel.
- **Search** — search messages across the current workspace with the header bar or <kbd>⌘K</kbd> / <kbd>Ctrl+K</kbd>.
- **Message actions** — hover a message for quick reactions and copy; click a reaction chip to toggle yours.
- **Profiles** — click any member (or the current user in the member list) for a profile card.
- **Responsive** — the channel drawer and member panel adapt to smaller screens.
- **Demo reset** — restore the starting data from the profile menu or the help dialog.

## Structure

```
src/
  App.tsx                 layout, state, routing of workspace/channel/voice state
  data/campusData.ts      mock members, workspaces, channels, and messages
  components/             channel sidebar, member list, message list, composer, voice UI, modals
  types.ts                shared types
  utils.ts                avatars, class names, reaction updates, file sizes
```

## Notes

- All data is local and in memory. Use **Reset demo data** to clear test messages.
- Voice, attachments from other users, and file uploads in production would need a backend.
- The bundled campus photos are sample attachments.