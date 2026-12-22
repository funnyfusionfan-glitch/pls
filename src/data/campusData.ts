import libraryImage from '../assets/images/campus_library_study_1795251230513.jpg';
import labImage from '../assets/images/science_lab_stem_1795251229394.jpg';
import campusImage from '../assets/images/hero_ics_campus_1795251230292.jpg';
import type { Channel, Member, Message, Reaction, Workspace } from '../types';

const MINUTE = 60_000;
const NOW = Date.now();
const mins = (minutesAgo: number) => NOW - minutesAgo * MINUTE;

const reaction = (emoji: string, count: number, mine = false): Reaction => ({
  emoji,
  count,
  mine,
});

const msg = (
  id: string,
  authorId: string,
  content: string,
  minutesAgo: number,
  time: string,
  extra: Partial<Message> = {},
): Message => ({
  id,
  authorId,
  content,
  time,
  ts: mins(minutesAgo),
  ...extra,
});

export const ME_BASE: Member = {
  id: 'me',
  name: 'Alex Rivera',
  role: 'student',
  status: 'online',
  hue: 205,
  bio: 'Junior · robotics club · always building something',
};

export const MEMBERS: Member[] = [
  ME_BASE,
  {
    id: 'teacher',
    name: 'Ms. Elena Alvarez',
    role: 'teacher',
    status: 'online',
    hue: 225,
    bio: 'Chemistry teacher · Room 214 · questions welcome anytime',
  },
  {
    id: 'maya',
    name: 'Maya Chen',
    role: 'student',
    status: 'online',
    hue: 174,
    bio: 'Biology nerd · cell diagrams are my love language',
  },
  {
    id: 'jordan',
    name: 'Jordan Lee',
    role: 'student',
    status: 'away',
    hue: 28,
    bio: 'Basketball team · algebra survivor',
  },
  {
    id: 'priya',
    name: 'Priya Nair',
    role: 'student',
    status: 'online',
    hue: 158,
    bio: 'Library regular · book recommendations welcome',
  },
  {
    id: 'sam',
    name: 'Sam Okafor',
    role: 'student',
    status: 'offline',
    hue: 348,
    bio: 'Film club · always running late',
  },
  {
    id: 'leo',
    name: 'Leo Park',
    role: 'student',
    status: 'online',
    hue: 258,
    bio: 'Robotics engineer in training · Arduino enthusiast',
  },
];

export const getMember = (id: string): Member => MEMBERS.find((member) => member.id === id) ?? ME_BASE;

export function cloneWorkspaces(): Workspace[] {
  const cloned = JSON.parse(JSON.stringify(INITIAL_WORKSPACES)) as Workspace[];
  const membersByWorkspace: Record<string, Record<string, Member>> = {};
  for (const member of MEMBERS) {
    // Each member belongs to all workspaces in the demo (simplified)
    for (const ws of cloned) {
      if (!membersByWorkspace[ws.id]) membersByWorkspace[ws.id] = {};
      membersByWorkspace[ws.id][member.id] = member;
    }
  }
  return cloned.map((ws) => ({
    ...ws,
    members: membersByWorkspace[ws.id] ?? {},
  }));
}

export const INITIAL_WORKSPACES: Workspace[] = [
  {
    id: 'maple-ridge',
    name: 'Maple Ridge High',
    emoji: '🏫',
    hue: 205,
    memberIds: ['me', 'teacher', 'maya', 'jordan', 'priya', 'sam'],
    channels: [
      {
        id: 'general',
        name: 'general',
        type: 'text',
        topic: 'School-wide updates, announcements, and everyday chat.',
        category: 'Text channels',
        messages: [
          msg(
            'general-1',
            'teacher',
            'Good morning, Maple Ridge! 👋 Reminder: science fair registration closes this Friday. Full details are in the portal under Events.',
            430,
            '8:40 AM',
            { reactions: [reaction('👍', 3), reaction('🎉', 2)] },
          ),
          msg(
            'general-2',
            'maya',
            'Thanks, Ms. Alvarez! I already signed up for the robotics category. 🎉',
            412,
            '8:57 AM',
          ),
          msg('general-3', 'me', 'Nice! I’ll bring the poster board materials tomorrow.', 404, '9:04 AM'),
          msg(
            'general-4',
            'jordan',
            'Quick question — is the algebra quiz still on Thursday? I want to prep properly.',
            265,
            '10:35 AM',
          ),
          msg(
            'general-5',
            'teacher',
            'Yes, Thursday at 10:00 in room 207. I’ll upload a review sheet tonight. 🙂',
            258,
            '10:41 AM',
          ),
          msg('general-6', 'me', 'Perfect, thanks!', 252, '10:47 AM'),
          msg(
            'general-7',
            'maya',
            'Also, who’s up for a study session before the quiz? I can share my notes.',
            190,
            '11:40 AM',
          ),
          msg('general-8', 'priya', 'I’m in! Maybe the library at 4pm?', 184, '11:46 AM'),
          msg('general-9', 'jordan', 'Count me in.', 178, '11:52 AM'),
        ],
      },
      {
        id: 'announcements',
        name: 'announcements',
        type: 'text',
        topic: 'Official updates from the school office. Posted by staff.',
        category: 'Text channels',
        unread: 2,
        messages: [
          msg(
            'announcement-1',
            'teacher',
            '📢 Winter parent-teacher conferences are scheduled for March 12. Sign-up slots are open in the portal.',
            1080,
            '6:10 AM',
            { attachments: [{ kind: 'image', src: campusImage, alt: 'Maple Ridge campus buildings', name: 'campus.jpg' }] },
          ),
          msg(
            'announcement-2',
            'teacher',
            '📢 The library will close at 3:30 PM on Friday for annual maintenance. Thanks for your understanding.',
            1060,
            '6:30 AM',
          ),
          msg(
            'announcement-3',
            'teacher',
            '📢 Reminder: all students must check out devices by Friday so we can run the spring inventory.',
            1040,
            '6:50 AM',
          ),
        ],
      },
      {
        id: 'math-101',
        name: 'math-101',
        type: 'text',
        topic: 'Algebra 2 · homework help, class notes, and quiz prep.',
        category: 'Text channels',
        unread: 1,
        messages: [
          msg(
            'math-1',
            'teacher',
            'Homework 4.2 is posted. Focus on factoring by grouping — I’ll walk through example 3 in class. 📝',
            620,
            '7:20 AM',
          ),
          msg(
            'math-2',
            'jordan',
            'Stuck on question 4. Does grouping mean we split the four terms into two pairs?',
            540,
            '8:20 AM',
          ),
          msg(
            'math-3',
            'teacher',
            'Exactly. Group the first two and the last two, then factor each pair. If the binomials match, you’re on the right track. I dropped a worked example below.',
            522,
            '8:38 AM',
            { attachments: [{ kind: 'file', name: 'grouping-example.pdf', size: '240 KB' }] },
          ),
          msg('math-4', 'me', 'Oh that makes sense — the binomials have to match', 512, '8:48 AM'),
          msg(
            'math-5',
            'teacher',
            'Yes! If they don’t match, try factoring out a negative sign from one pair. You’ve got this.',
            510,
            '8:50 AM',
          ),
        ],
      },
      {
        id: 'physics-lab',
        name: 'physics-lab',
        type: 'text',
        topic: 'Physics lab notes, safety reminders, and experiment photos.',
        category: 'Text channels',
        messages: [
          msg(
            'physics-1',
            'teacher',
            'Lab safety reminder: goggles on for every density lab. Please review the checklist before Thursday’s session. 🧪',
            720,
            '6:50 AM',
          ),
          msg(
            'physics-2',
            'maya',
            'Already goggled up. The old balance beam in the background is surprisingly good for center-of-mass demos.',
            698,
            '7:22 AM',
          ),
          msg(
            'physics-3',
            'teacher',
            'Haha, true. Here’s a photo from last week’s lab.',
            694,
            '7:26 AM',
            { attachments: [{ kind: 'image', src: labImage, alt: 'Students working at the science lab benches', name: 'science-lab.jpg' }] },
          ),
          msg(
            'physics-4',
            'priya',
            'That setup looks so clean. Can we use it for the terminal velocity experiment?',
            658,
            '8:02 AM',
          ),
          msg(
            'physics-5',
            'teacher',
            'Absolutely — I’ll reserve the lab for Thursday. Just send me your group plan by Wednesday.',
            652,
            '8:10 AM',
          ),
        ],
      },
      {
        id: 'office-hours',
        name: 'office-hours',
        type: 'text',
        topic: 'Teacher office hours and private scheduling. Teachers only.',
        category: 'Text channels',
        staffOnly: true,
        messages: [
          msg(
            'office-1',
            'teacher',
            'Office hours are today from 3:00–4:00 PM in room 214. Drop by or book a slot in the portal.',
            900,
            '8:00 AM',
          ),
          msg(
            'office-2',
            'teacher',
            'I have a few slots left after 3:30 if you need a longer chat.',
            820,
            '2:30 PM',
          ),
          msg('office-3', 'jordan', 'I’ll stop by at 3:15 — thanks!', 800, '2:45 PM'),
        ],
      },
      {
        id: 'lounge',
        name: 'Lounge',
        type: 'voice',
        topic: 'Casual chats, brain breaks, and low-stakes conversation.',
        category: 'Voice channels',
        voiceMemberIds: ['maya', 'jordan', 'teacher'],
      },
      {
        id: 'study-room',
        name: 'Study Room A',
        type: 'voice',
        topic: 'Focus sessions with headphones on. Mute when you’re deep in work.',
        category: 'Voice channels',
        voiceMemberIds: ['priya', 'sam'],
      },
    ],
  },
  {
    id: 'robotics',
    name: 'Robotics Lab',
    emoji: '🤖',
    hue: 258,
    memberIds: ['me', 'teacher', 'maya', 'leo'],
    channels: [
      {
        id: 'projects',
        name: 'projects',
        type: 'text',
        topic: 'Build updates, code snippets, and team decisions.',
        category: 'Text channels',
        messages: [
          msg(
            'robot-project-1',
            'me',
            'Team update: the arm motor works, but it stalls under load. Any ideas?',
            900,
            '9:10 AM',
          ),
          msg(
            'robot-project-2',
            'leo',
            'Check the gear ratio first. If it stalls only under load, we may need a higher-torque motor or a belt upgrade.',
            880,
            '9:30 AM',
          ),
          msg(
            'robot-project-3',
            'teacher',
            'Good troubleshooting. Add a current sensor reading to the log so we can see the draw at stall.',
            860,
            '9:50 AM',
          ),
          msg('robot-project-4', 'me', 'On it. I’ll post the readings tonight.', 855, '9:56 AM'),
          msg(
            'robot-project-5',
            'leo',
            'Nice. If the current spikes, don’t force it — we can prototype the new mount on the bench.',
            820,
            '10:30 AM',
          ),
        ],
      },
      {
        id: 'questions',
        name: 'questions',
        type: 'text',
        topic: 'Ask the team anything about code, hardware, or the build.',
        category: 'Text channels',
        messages: [
          msg(
            'robot-question-1',
            'maya',
            'New to Arduino — what’s the best way to blink an LED without losing an hour to wiring? 😅',
            700,
            '11:00 AM',
          ),
          msg(
            'robot-question-2',
            'leo',
            'Start with the built-in blink example, then change the delay. Once that works, add the button last.',
            680,
            '11:20 AM',
          ),
          msg('robot-question-3', 'me', 'Can someone share the pinout diagram for the starter kit?', 670, '11:30 AM'),
          msg('robot-question-4', 'leo', 'I’ll drop it in the files channel soon.', 668, '11:32 AM'),
        ],
      },
      {
        id: 'robot-updates',
        name: 'robot-updates',
        type: 'text',
        topic: 'Competition schedules, firmware releases, and milestone wins.',
        category: 'Text channels',
        messages: [
          msg(
            'robot-update-1',
            'teacher',
            'Team, the regional competition application is due in two weeks. Please review the rubric with your captains.',
            1200,
            '8:00 AM',
          ),
          msg(
            'robot-update-2',
            'leo',
            'Update: the chassis is assembled and the drivetrain passes the first test run.',
            1180,
            '8:20 AM',
          ),
          msg('robot-update-3', 'me', 'That’s huge, Leo. Which motors are you running?', 1170, '8:25 AM'),
          msg('robot-update-4', 'leo', 'Same as last year for now. I’ll post the firmware build after cleanup.', 1165, '8:27 AM'),
        ],
      },
      {
        id: 'workshop',
        name: 'Workshop',
        type: 'voice',
        topic: 'Soldering, coding, and troubleshooting sessions.',
        category: 'Voice channels',
        voiceMemberIds: ['leo', 'teacher'],
      },
    ],
  },
  {
    id: 'library',
    name: 'Library',
    emoji: '📚',
    hue: 158,
    memberIds: ['me', 'teacher', 'priya', 'sam'],
    channels: [
      {
        id: 'quiet-study',
        name: 'quiet-study',
        type: 'text',
        topic: 'Headphones on, questions only, and quiet encouragement.',
        category: 'Text channels',
        unread: 1,
        messages: [
          msg(
            'study-1',
            'priya',
            'Starting a two-hour focus block. If you’re studying too, drop a 👍 and we’ll keep each other honest.',
            500,
            '9:40 AM',
            { attachments: [{ kind: 'image', src: libraryImage, alt: 'A quiet corner of the school library', name: 'library.jpg' }] },
          ),
          msg('study-2', 'me', '👍', 495, '9:45 AM'),
          msg(
            'study-3',
            'sam',
            'Joining for the last hour. My phone is in another room. 📵',
            490,
            '9:50 AM',
          ),
          msg('study-4', 'priya', 'That’s the spirit. Good luck today!', 485, '9:55 AM'),
        ],
      },
      {
        id: 'book-club',
        name: 'book-club',
        type: 'text',
        topic: 'What everyone is reading, favorite passages, and next picks.',
        category: 'Text channels',
        messages: [
          msg('book-1', 'sam', 'I’m halfway through the mystery and I refuse to spoil anything. 😄', 800, '10:00 AM'),
          msg('book-2', 'priya', 'No spoilers! What’s the vibe so far?', 780, '10:20 AM'),
          msg('book-3', 'sam', 'Gripping. The ending is going to be wild.', 770, '10:25 AM'),
          msg(
            'book-4',
            'teacher',
            'If anyone wants a non-mystery option for next month, I can bring a few from the staff shelf.',
            750,
            '10:45 AM',
          ),
        ],
      },
      {
        id: 'reading-room',
        name: 'Reading Room',
        type: 'voice',
        topic: 'Quiet reading with optional chat.',
        category: 'Voice channels',
        voiceMemberIds: ['priya', 'sam'],
      },
    ],
  },
];