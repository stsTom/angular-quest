import { NavItem } from '../../core/models/nav-item.model';

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', group: 'Learn', icon: 'M3 11l9-8 9 8M5 10v10h14V10' },
  {
    id: 'topics',
    label: 'Topics',
    group: 'Learn',
    icon: 'M4 6h16M4 12h16M4 18h16',
    children: [
      { id: 'components', label: 'Components' },
      { id: 'signals', label: 'Signals' },
    ],
  },
  { id: 'quizzes', label: 'Quizzes', group: 'Learn', icon: 'M9 9a3 3 0 1 1 3 3v2M12 18h.01' },
  { id: 'practice-lab', label: 'Practice Lab', group: 'Learn', icon: 'M8 6l-6 6 6 6M16 6l6 6-6 6' },
  { id: 'tasks', label: 'Tasks', group: 'Learn', icon: 'M9 11l3 3 8-8M20 13v7H4V4h11' },
  {
    id: 'community',
    label: 'Community',
    group: 'Community',
    icon: 'M3 5h18v12H8l-5 4z',
  },
  {
    id: 'profile',
    label: 'Profile',
    group: 'Account',
    icon: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 8 0 0 1 16 0',
  },
  {
    id: 'admin',
    label: 'Admin / Moderation',
    group: 'Account',
    icon: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  },
];
