-- Campus Connect Seed Data
-- Run with: wrangler d1 execute campus-connect --file=./src/migrations/0002_seed.sql
-- Prerequisite: 0001_initial.sql must be applied first

-- Workspaces
INSERT OR REPLACE INTO workspaces (id, name, emoji, hue) VALUES
  ('maple-ridge', 'Maple Ridge High', '🏫', 205),
  ('robotics', 'Robotics Lab', '🤖', 258),
  ('library', 'Library', '📚', 158);

-- Members (maple-ridge workspace)
INSERT OR REPLACE INTO members (id, name, role, status, hue, bio, workspace_id) VALUES
  ('me', 'Alex Rivera', 'student', 'online', 205, 'Junior · robotics club · always building something', 'maple-ridge'),
  ('teacher', 'Ms. Elena Alvarez', 'teacher', 'online', 225, 'Chemistry teacher · Room 214 · questions welcome anytime', 'maple-ridge'),
  ('maya', 'Maya Chen', 'student', 'online', 174, 'Biology nerd · cell diagrams are my love language', 'maple-ridge'),
  ('jordan', 'Jordan Lee', 'student', 'away', 28, 'Basketball team · algebra survivor', 'maple-ridge'),
  ('priya', 'Priya Nair', 'student', 'online', 158, 'Library regular · book recommendations welcome', 'maple-ridge'),
  ('sam', 'Sam Okafor', 'student', 'offline', 348, 'Film club · always running late', 'maple-ridge'),
  ('leo', 'Leo Park', 'student', 'online', 258, 'Robotics engineer in training · Arduino enthusiast', 'maple-ridge');

-- Channels (maple-ridge)
INSERT OR REPLACE INTO channels (id, name, type, topic, category, workspace_id, staff_only, unread) VALUES
  ('general', 'general', 'text', 'School-wide updates, announcements, and everyday chat.', 'Text channels', 'maple-ridge', 0, 0),
  ('announcements', 'announcements', 'text', 'Official updates from the school office. Posted by staff.', 'Text channels', 'maple-ridge', 0, 2),
  ('math-101', 'math-101', 'text', 'Algebra 2 · homework help, class notes, and quiz prep.', 'Text channels', 'maple-ridge', 0, 1),
  ('physics-lab', 'physics-lab', 'text', 'Physics lab notes, safety reminders, and experiment photos.', 'Text channels', 'maple-ridge', 0, 0),
  ('office-hours', 'office-hours', 'text', 'Teacher office hours and private scheduling. Teachers only.', 'Text channels', 'maple-ridge', 1, 0),
  ('lounge', 'Lounge', 'voice', 'Casual chats, brain breaks, and low-stakes conversation.', 'Voice channels', 'maple-ridge', 0, 0),
  ('study-room', 'Study Room A', 'voice', 'Focus sessions with headphones on. Mute when you\'re deep in work.', 'Voice channels', 'maple-ridge', 0, 0);

-- Voice members (currently in voice rooms)
INSERT OR REPLACE INTO voice_members (channel_id, member_id) VALUES
  ('lounge', 'maya'),
  ('lounge', 'jordan'),
  ('lounge', 'teacher'),
  ('study-room', 'priya'),
  ('study-room', 'sam');

-- Messages for general channel
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('general-1', 'general', 'teacher', 'Good morning, Maple Ridge! 👋 Reminder: science fair registration closes this Friday. Full details are in the portal under Events.', '8:40 AM', strftime('%s','now') - 430*60),
  ('general-2', 'general', 'maya', 'Thanks, Ms. Alvarez! I already signed up for the robotics category. 🎉', '8:57 AM', strftime('%s','now') - 412*60),
  ('general-3', 'general', 'me', 'Nice! I’ll bring the poster board materials tomorrow.', '9:04 AM', strftime('%s','now') - 404*60),
  ('general-4', 'general', 'jordan', 'Quick question — is the algebra quiz still on Thursday? I want to prep properly.', '10:35 AM', strftime('%s','now') - 265*60),
  ('general-5', 'general', 'teacher', 'Yes, Thursday at 10:00 in room 207. I’ll upload a review sheet tonight. 🙂', '10:41 AM', strftime('%s','now') - 258*60),
  ('general-6', 'general', 'me', 'Perfect, thanks!', '10:47 AM', strftime('%s','now') - 252*60),
  ('general-7', 'general', 'maya', 'Also, who’s up for a study session before the quiz? I can share my notes.', '11:40 AM', strftime('%s','now') - 190*60),
  ('general-8', 'general', 'priya', 'I’m in! Maybe the library at 4pm?', '11:46 AM', strftime('%s','now') - 184*60),
  ('general-9', 'general', 'jordan', 'Count me in.', '11:52 AM', strftime('%s','now') - 178*60);

-- Reactions for general messages
INSERT OR REPLACE INTO reactions (message_id, emoji, member_id) VALUES
  ('general-1', '👍', 'me'),
  ('general-1', '👍', 'maya'),
  ('general-1', '👍', 'priya'),
  ('general-1', '🎉', 'maya'),
  ('general-1', '🎉', 'jordan'),
  ('general-2', '👍', 'teacher');

-- Messages for announcements channel
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('announcement-1', 'announcements', 'teacher', '📢 Winter parent-teacher conferences are scheduled for March 12. Sign-up slots are open in the portal.', '6:10 AM', strftime('%s','now') - 1080*60),
  ('announcement-2', 'announcements', 'teacher', '📢 The library will close at 3:30 PM on Friday for annual maintenance. Thanks for your understanding.', '6:30 AM', strftime('%s','now') - 1060*60),
  ('announcement-3', 'announcements', 'teacher', '📢 Reminder: all students must check out devices by Friday so we can run the spring inventory.', '6:50 AM', strftime('%s','now') - 1040*60);

-- Messages for math-101 channel
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('math-1', 'math-101', 'teacher', 'Homework 4.2 is posted. Focus on factoring by grouping — I’ll walk through example 3 in class. 📝', '7:20 AM', strftime('%s','now') - 620*60),
  ('math-2', 'math-101', 'jordan', 'Stuck on question 4. Does grouping mean we split the four terms into two pairs?', '8:20 AM', strftime('%s','now') - 540*60),
  ('math-3', 'math-101', 'teacher', 'Exactly. Group the first two and the last two, then factor each pair. If the binomials match, you’re on the right track.', '8:38 AM', strftime('%s','now') - 522*60),
  ('math-4', 'math-101', 'me', 'Oh that makes sense — the binomials have to match', '8:48 AM', strftime('%s','now') - 512*60),
  ('math-5', 'math-101', 'teacher', 'Yes! If they don’t match, try factoring out a negative sign from one pair. You’ve got this.', '8:50 AM', strftime('%s','now') - 510*60);

-- Messages for physics-lab channel
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('physics-1', 'physics-lab', 'teacher', 'Lab safety reminder: goggles on for every density lab. Please review the checklist before Thursday’s session. 🧪', '6:50 AM', strftime('%s','now') - 720*60),
  ('physics-2', 'physics-lab', 'maya', 'Already goggled up. The old balance beam in the background is surprisingly good for center-of-mass demos.', '7:22 AM', strftime('%s','now') - 698*60),
  ('physics-3', 'physics-lab', 'teacher', 'Haha, true. Here’s a photo from last week’s lab.', '7:26 AM', strftime('%s','now') - 694*60),
  ('physics-4', 'physics-lab', 'priya', 'That setup looks so clean. Can we use it for the terminal velocity experiment?', '8:02 AM', strftime('%s','now') - 658*60),
  ('physics-5', 'physics-lab', 'teacher', 'Absolutely — I’ll reserve the lab for Thursday. Just send me your group plan by Wednesday.', '8:10 AM', strftime('%s','now') - 652*60);

-- Messages for office-hours channel (teacher only)
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('office-1', 'office-hours', 'teacher', 'Office hours are today from 3:00–4:00 PM in room 214. Drop by or book a slot in the portal.', '8:00 AM', strftime('%s','now') - 900*60),
  ('office-2', 'office-hours', 'teacher', 'I have a few slots left after 3:30 if you need a longer chat.', '2:30 PM', strftime('%s','now') - 820*60),
  ('office-3', 'office-hours', 'jordan', 'I’ll stop by at 3:15 — thanks!', '2:45 PM', strftime('%s','now') - 800*60);

-- Robotics workspace channels
INSERT OR REPLACE INTO channels (id, name, type, topic, category, workspace_id, staff_only, unread) VALUES
  ('projects', 'projects', 'text', 'Build updates, code snippets, and team decisions.', 'Text channels', 'robotics', 0, 0),
  ('questions', 'questions', 'text', 'Ask the team anything about code, hardware, or the build.', 'Text channels', 'robotics', 0, 0),
  ('robot-updates', 'robot-updates', 'text', 'Competition schedules, firmware releases, and milestone wins.', 'Text channels', 'robotics', 0, 0),
  ('workshop', 'Workshop', 'voice', 'Soldering, coding, and troubleshooting sessions.', 'Voice channels', 'robotics', 0, 0);

-- Robotics workspace members
INSERT OR REPLACE INTO members (id, name, role, status, hue, bio, workspace_id) VALUES
  ('me', 'Alex Rivera', 'student', 'online', 205, 'Junior · robotics club · always building something', 'robotics'),
  ('teacher', 'Ms. Elena Alvarez', 'teacher', 'online', 225, 'Chemistry teacher · Room 214 · questions welcome anytime', 'robotics'),
  ('maya', 'Maya Chen', 'student', 'online', 174, 'Biology nerd · cell diagrams are my love language', 'robotics'),
  ('leo', 'Leo Park', 'student', 'online', 258, 'Robotics engineer in training · Arduino enthusiast', 'robotics');

-- Voice members for robotics
INSERT OR REPLACE INTO voice_members (channel_id, member_id) VALUES
  ('workshop', 'leo'),
  ('workshop', 'teacher');

-- Messages for robotics projects
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('robot-project-1', 'projects', 'me', 'Team update: the arm motor works, but it stalls under load. Any ideas?', '9:10 AM', strftime('%s','now') - 900*60),
  ('robot-project-2', 'projects', 'leo', 'Check the gear ratio first. If it stalls only under load, we may need a higher-torque motor or a belt upgrade.', '9:30 AM', strftime('%s','now') - 880*60),
  ('robot-project-3', 'projects', 'teacher', 'Good troubleshooting. Add a current sensor reading to the log so we can see the draw at stall.', '9:50 AM', strftime('%s','now') - 860*60),
  ('robot-project-4', 'projects', 'me', 'On it. I’ll post the readings tonight.', '9:56 AM', strftime('%s','now') - 855*60),
  ('robot-project-5', 'projects', 'leo', 'Nice. If the current spikes, don’t force it — we can prototype the new mount on the bench.', '10:30 AM', strftime('%s','now') - 820*60);

-- Messages for robotics questions
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('robot-question-1', 'questions', 'maya', 'New to Arduino — what’s the best way to blink an LED without losing an hour to wiring? 😅', '11:00 AM', strftime('%s','now') - 700*60),
  ('robot-question-2', 'questions', 'leo', 'Start with the built-in blink example, then change the delay. Once that works, add the button last.', '11:20 AM', strftime('%s','now') - 680*60),
  ('robot-question-3', 'questions', 'me', 'Can someone share the pinout diagram for the starter kit?', '11:30 AM', strftime('%s','now') - 670*60),
  ('robot-question-4', 'questions', 'leo', 'I’ll drop it in the files channel soon.', '11:32 AM', strftime('%s','now') - 668*60);

-- Messages for robotics updates
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('robot-update-1', 'robot-updates', 'teacher', 'Team, the regional competition application is due in two weeks. Please review the rubric with your captains.', '8:00 AM', strftime('%s','now') - 1200*60),
  ('robot-update-2', 'robot-updates', 'leo', 'Update: the chassis is assembled and the drivetrain passes the first test run.', '8:20 AM', strftime('%s','now') - 1180*60),
  ('robot-update-3', 'robot-updates', 'me', 'That’s huge, Leo. Which motors are you running?', '8:25 AM', strftime('%s','now') - 1170*60),
  ('robot-update-4', 'robot-updates', 'leo', 'Same as last year for now. I’ll post the firmware build after cleanup.', '8:27 AM', strftime('%s','now') - 1165*60);

-- Library workspace channels
INSERT OR REPLACE INTO channels (id, name, type, topic, category, workspace_id, staff_only, unread) VALUES
  ('quiet-study', 'quiet-study', 'text', 'Headphones on, questions only, and quiet encouragement.', 'Text channels', 'library', 0, 1),
  ('book-club', 'book-club', 'text', 'What everyone is reading, favorite passages, and next picks.', 'Text channels', 'library', 0, 0),
  ('reading-room', 'Reading Room', 'voice', 'Quiet reading with optional chat.', 'Voice channels', 'library', 0, 0);

-- Library workspace members
INSERT OR REPLACE INTO members (id, name, role, status, hue, bio, workspace_id) VALUES
  ('me', 'Alex Rivera', 'student', 'online', 205, 'Junior · robotics club · always building something', 'library'),
  ('teacher', 'Ms. Elena Alvarez', 'teacher', 'online', 225, 'Chemistry teacher · Room 214 · questions welcome anytime', 'library'),
  ('priya', 'Priya Nair', 'student', 'online', 158, 'Library regular · book recommendations welcome', 'library'),
  ('sam', 'Sam Okafor', 'student', 'offline', 348, 'Film club · always running late', 'library');

-- Voice members for library
INSERT OR REPLACE INTO voice_members (channel_id, member_id) VALUES
  ('reading-room', 'priya'),
  ('reading-room', 'sam');

-- Messages for library quiet-study
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('study-1', 'quiet-study', 'priya', 'Starting a two-hour focus block. If you’re studying too, drop a 👍 and we’ll keep each other honest.', '9:40 AM', strftime('%s','now') - 500*60),
  ('study-2', 'quiet-study', 'me', '👍', '9:45 AM', strftime('%s','now') - 495*60),
  ('study-3', 'quiet-study', 'sam', 'Joining for the last hour. My phone is in another room. 📵', '9:50 AM', strftime('%s','now') - 490*60),
  ('study-4', 'quiet-study', 'priya', 'That’s the spirit. Good luck today!', '9:55 AM', strftime('%s','now') - 485*60);

-- Messages for library book-club
INSERT OR REPLACE INTO messages (id, channel_id, author_id, content, time, ts) VALUES
  ('book-1', 'book-club', 'sam', 'I’m halfway through the mystery and I refuse to spoil anything. 😄', '10:00 AM', strftime('%s','now') - 800*60),
  ('book-2', 'book-club', 'priya', 'No spoilers! What’s the vibe so far?', '10:20 AM', strftime('%s','now') - 780*60),
  ('book-3', 'book-club', 'sam', 'Gripping. The ending is going to be wild.', '10:25 AM', strftime('%s','now') - 770*60),
  ('book-4', 'book-club', 'teacher', 'If anyone wants a non-mystery option for next month, I can bring a few from the staff shelf.', '10:45 AM', strftime('%s','now') - 750*60);