export type TaskStatus = 'in-process' | 'reviewing' | 'on-hold' | 'complete'

export type Member = {
  id: string
  name: string
  avatar: string
}

export type Task = {
  id: string
  title: string
  subtitle?: string
  description: string
  priority: 'High' | 'Medium' | 'Low'
  status: TaskStatus
  progress: number
  comments: number
  daysLeft: number
  dateLabel: string
  members: Member[]
  extraMembers: number
  files: { name: string; type: 'pdf' | 'doc' }[]
  checklist: { id: string; label: string; done: boolean }[]
  calendar?: {
    hour: string
    timeRange: string
    color: 'cyan' | 'peach' | 'pink' | 'green'
  }
}

export const currentUser: Member = {
  id: 'me',
  name: 'Amelia Charlotte',
  avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
}

export const members: Member[] = [
  { id: 'm1', name: 'Lena Park', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: 'm2', name: 'Noah Kim', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: 'm3', name: 'Mia Chen', avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
  { id: 'm4', name: 'Owen Brooks', avatar: 'https://randomuser.me/api/portraits/men/75.jpg' },
  { id: 'm5', name: 'Ava Patel', avatar: 'https://randomuser.me/api/portraits/women/21.jpg' },
  { id: 'm6', name: 'Eli Ward', avatar: 'https://randomuser.me/api/portraits/men/11.jpg' },
]

export const tasks: Task[] = [
  {
    id: 'editor-guidelines',
    title: 'Editor Guideline development',
    subtitle: 'Content ops',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc maximus, nulla ut commodo sagittis, sapien dui mattis dui, non pulvinar lorem felis nec erat.',
    priority: 'High',
    status: 'in-process',
    progress: 40,
    comments: 10,
    daysLeft: 10,
    dateLabel: 'Aug 31',
    members: [members[0], members[1], members[2], members[3]],
    extraMembers: 3,
    files: [
      { name: 'brief.pdf', type: 'pdf' },
      { name: 'notes.doc', type: 'doc' },
    ],
    checklist: [
      { id: 'c1', label: 'Client requirements', done: true },
      { id: 'c2', label: 'Editorial outline', done: false },
      { id: 'c3', label: 'Review with team', done: false },
    ],
  },
  {
    id: 'wireframe',
    title: 'Create website wireframe design for SaaS product',
    subtitle: 'Create Wireframe',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc maximus, nulla ut commodo sagittis, sapien dui mattis dui, non pulvinar lorem felis nec erat',
    priority: 'High',
    status: 'in-process',
    progress: 35,
    comments: 8,
    daysLeft: 6,
    dateLabel: 'Aug 31',
    members: [members[0], members[4]],
    extraMembers: 1,
    files: [
      { name: 'wireframe.pdf', type: 'pdf' },
      { name: 'spec.doc', type: 'doc' },
    ],
    checklist: [
      { id: 'c1', label: 'Client requirements', done: true },
      { id: 'c2', label: 'High-Fidelity website design', done: false },
      { id: 'c3', label: 'Website assets creation', done: false },
    ],
    calendar: {
      hour: '08 AM',
      timeRange: '8:00 AM - 9:30 AM',
      color: 'cyan',
    },
  },
  {
    id: 'prototype',
    title: 'Prototype',
    subtitle: 'Ecommerce website prototype',
    description: 'Interactive prototype for the ecommerce website flow and main screens.',
    priority: 'Medium',
    status: 'reviewing',
    progress: 70,
    comments: 4,
    daysLeft: 4,
    dateLabel: 'Aug 30',
    members: [members[5]],
    extraMembers: 0,
    files: [{ name: 'prototype.pdf', type: 'pdf' }],
    checklist: [
      { id: 'c1', label: 'User flow', done: true },
      { id: 'c2', label: 'Clickable prototype', done: false },
    ],
    calendar: {
      hour: '11 AM',
      timeRange: '11:00 AM - 12:30 PM',
      color: 'peach',
    },
  },
  {
    id: 'assets',
    title: 'Assets',
    subtitle: 'Website home page assets',
    description: 'Collect and organize home page visual assets for development handoff.',
    priority: 'Medium',
    status: 'on-hold',
    progress: 20,
    comments: 2,
    daysLeft: 8,
    dateLabel: 'Aug 29',
    members: [members[1], members[2]],
    extraMembers: 0,
    files: [{ name: 'assets.doc', type: 'doc' }],
    checklist: [{ id: 'c1', label: 'Export icons', done: false }],
    calendar: {
      hour: '02 PM',
      timeRange: '2:00 PM - 3:30 PM',
      color: 'pink',
    },
  },
  {
    id: 'animation',
    title: 'Animation',
    subtitle: 'Prototype page animation',
    description: 'Motion design for prototype page transitions and micro-interactions.',
    priority: 'Low',
    status: 'complete',
    progress: 100,
    comments: 6,
    daysLeft: 0,
    dateLabel: 'Aug 18',
    members: [members[0], members[3], members[4]],
    extraMembers: 1,
    files: [{ name: 'motion.pdf', type: 'pdf' }],
    checklist: [{ id: 'c1', label: 'Motion spec', done: true }],
    calendar: {
      hour: '05 PM',
      timeRange: '8:00 AM - 9:30 AM',
      color: 'green',
    },
  },
]

export const overview = [
  { status: 'in-process' as const, title: 'In Process', count: 5, date: 'Aug 31', tone: 'blue' },
  { status: 'reviewing' as const, title: 'Reviewing', count: 3, date: 'Aug 30', tone: 'yellow' },
  { status: 'on-hold' as const, title: 'On Hold', count: 11, date: 'Aug 29', tone: 'purple' },
  { status: 'complete' as const, title: 'Complete', count: 8, date: 'Aug 18', tone: 'green' },
]

export const weekDays = [
  { date: 17, day: 'Sun' },
  { date: 18, day: 'Mon' },
  { date: 19, day: 'Tue' },
  { date: 20, day: 'Wed' },
  { date: 21, day: 'Thu' },
  { date: 22, day: 'Fri' },
  { date: 23, day: 'Sat' },
]

export const hours = ['08 AM', '09 AM', '10 AM', '11 AM', '12 PM', '01 PM', '02 PM', '03 PM', '04 PM', '05 PM', '06 PM']
