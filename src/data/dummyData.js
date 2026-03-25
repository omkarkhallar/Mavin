export const sideMenu = [
  { id: 'chats', label: 'Chats', badge: 3 },
  { id: 'friends', label: 'Friends' }
];

export const avatarChoices = [
  'anna', 'olivia', 'sam', 'sara', 'lily', 'clara', 'andy', 'ruben',
  'mia', 'noah', 'liam', 'ava', 'isla', 'leo', 'sofia', 'jude',
  'nora', 'elias', 'zoe', 'aria', 'kai', 'mila', 'ethan', 'ivy',
  'owen', 'hazel', 'ezra', 'luna', 'theo', 'maya', 'alex', 'nova',
  'ryan', 'chloe', 'adam', 'kiara', 'jason', 'elena', 'victor', 'sienna',
  'oscar', 'rhea', 'vihaan', 'zara', 'henry', 'nina', 'ian', 'skye'
];

export const currentUser = {
  fullName: 'Omkar Khallar',
  username: 'omkarkhallar',
  password: '******',
  avatarSeed: 'omkar-profile',
  avatarStyle: 'lorelei'
};

export const friendRequests = [
  { id: 'fr1', name: 'Diana Collins', role: 'Product Designer' },
  { id: 'fr2', name: 'Mark Nolan', role: 'Engineer' }
];

export const chats = [
  {
    id: 'c1',
    name: 'Jasmin Lowery',
    username: 'jasmin.lowery',
    status: 'Online',
    avatarSeed: 'jasmin-lowery',
    avatarStyle: 'adventurerNeutral',
    lastMessagePreview: 'I added new flows to our design system.',
    time: '4m',
    unread: 1,
    messages: [
      {
        id: 'm1',
        fromMe: false,
        sender: 'Jasmin Lowery',
        text: 'I added new flows to our design system. Now you can use them for your projects!',
        meta: '23 • 09:20'
      },
      {
        id: 'm2',
        fromMe: false,
        sender: 'Jasmin Lowery',
        text: 'Hey! I pushed updated mockups for the onboarding flow.',
        meta: '16 • 09:24'
      },
      {
        id: 'm3',
        fromMe: true,
        sender: 'You',
        text: 'Great, I will review and send feedback in 20 minutes.',
        meta: '10 • 09:27'
      }
    ]
  },
  {
    id: 'c2',
    name: 'Osman Campos',
    username: 'osman.campos',
    status: 'Online',
    avatarSeed: 'osman-campos',
    avatarStyle: 'bottts',
    lastMessagePreview: 'You: Hey! We are ready to deploy.',
    time: '20m',
    unread: 0,
    messages: [
      {
        id: 'm6',
        fromMe: false,
        sender: 'Osman Campos',
        text: 'You: Hey! We are ready to deploy.',
        meta: '20m'
      }
    ]
  },
  {
    id: 'c3',
    name: 'Jayden Church',
    username: 'jayden.church',
    status: 'Away',
    avatarSeed: 'jayden-church',
    avatarStyle: 'avataaars',
    lastMessagePreview: 'I prepared some variants for review.',
    time: '1h',
    unread: 0,
    messages: [
      {
        id: 'm7',
        fromMe: false,
        sender: 'Jayden Church',
        text: 'I prepared some variants for review.',
        meta: '1h'
      }
    ]
  }
];
