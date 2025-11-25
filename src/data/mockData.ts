import type { ClaimInvite, PropFeedback, UserProfile, ValueTag } from '../types'

export const values: ValueTag[] = [
  {
    id: 'leadership',
    label: 'Leadership',
    description: 'Guides teams with calm clarity and gives credit forward.',
    color: '#4a689f',
  },
  {
    id: 'initiative',
    label: 'Initiative',
    description: 'Moves first, unblocks others, and creates momentum.',
    color: '#639442',
  },
  {
    id: 'craft',
    label: 'Craft',
    description: 'Delivers thoughtful, resilient solutions with taste.',
    color: '#2f4858',
  },
  {
    id: 'empathy',
    label: 'Empathy',
    description: 'Listens, frames intent, and elevates the humans involved.',
    color: '#d97757',
  },
  {
    id: 'velocity',
    label: 'Velocity',
    description: 'Ships with rhythm, balancing speed and quality.',
    color: '#3b82f6',
  },
]

export const profile: UserProfile = {
  id: 'user-1',
  name: 'Nia Chen',
  username: 'niachen',
  headline: 'Design systems lead @ Atelier — crafting humane tools',
  avatar:
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=200&q=80',
  location: 'Brooklyn, NY',
  company: 'Atelier',
  stats: {
    received: 124,
    given: 68,
    orgs: 3,
  },
  aliases: [
    { type: 'email', handle: 'nia@props.to', verified: true, primary: true },
    { type: 'slack', handle: 'nia.chen', verified: true },
    { type: 'instagram', handle: '@nia.sketches', verified: true },
    { type: 'twitter', handle: '@nia.codes', verified: false, pending: true },
    { type: 'gmail', handle: 'niachen@gmail.com', verified: false },
  ],
  focusValues: ['initiative', 'craft', 'empathy'],
}

export const feed: PropFeedback[] = [
  {
    id: '1',
    sender: 'Amaya S., Eng Manager @ Atlas',
    recipientHandle: 'niachen',
    org: 'Atlas',
    valueId: 'leadership',
    message:
      'You mediated the Slack outage postmortem with so much composure. People felt heard, and the action plan was solid inside 30 minutes.',
    source: 'Slack',
    timestamp: '2h ago',
    visibility: 'public',
    highlighted: true,
  },
  {
    id: '2',
    sender: 'Bruno C., Product @ Kite',
    recipientHandle: 'niachen',
    org: 'Kite',
    valueId: 'craft',
    message:
      'The Teams integration brief was a masterclass. Every edge case mapped, clean prototypes, and you still shipped in 10 days.',
    source: 'Teams',
    timestamp: 'Yesterday',
    visibility: 'public',
    media:
      'https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '3',
    sender: 'Priya @ Commonroom',
    recipientHandle: 'niachen',
    valueId: 'initiative',
    message:
      'You quietly organized onboarding buddies for new hires. Our time-to-first-commit dropped by half. Thank you for leading without asking.',
    source: 'Email',
    timestamp: '2d ago',
    visibility: 'private',
  },
  {
    id: '4',
    sender: 'Arlo on behalf of #design-crit',
    recipientHandle: 'niachen',
    org: 'Atelier',
    valueId: 'empathy',
    message:
      'You reframed the critique around user intentions instead of pixels. The junior designers left energized instead of anxious.',
    source: 'Slack',
    timestamp: '4d ago',
    visibility: 'public',
  },
  {
    id: '5',
    sender: 'Lena, VP People @ Northwind',
    recipientHandle: 'niachen',
    valueId: 'velocity',
    message:
      'Pilot launch shipped a week early and the retro you facilitated was the best we have had. Felt like collective ownership, not heroics.',
    source: 'Direct',
    timestamp: '1w ago',
    visibility: 'public',
  },
]

export const claimInvites: ClaimInvite[] = [
  {
    id: 'c1',
    link: 'props.to/instagram/nia.sketches',
    source: 'Instagram',
    note: 'Captured love from your illustration community.',
  },
  {
    id: 'c2',
    link: 'props.to/gmail/niachen@gmail.com',
    source: 'Gmail',
    note: '6 private props waiting from past teammates.',
  },
  {
    id: 'c3',
    link: 'props.to/twitter/nia.codes',
    source: 'Twitter / X',
    note: 'Your public shout-outs are ready to claim.',
  },
]
