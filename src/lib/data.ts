
import { Music, Users, Heart } from 'lucide-react';
import type { Community, TeamMember } from './types';

// This file is now a fallback and will be removed once all data is on firestore.

export const communities: Omit<Community, 'id' | 'Description' | 'Location' | 'Leader' | 'Phone'>[] = [
  {
    Name: 'St. Cecilia Choir',
    icon: Music,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'church choir',
  },
  {
    Name: 'Catholic Men Association',
    icon: Users,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'mens group',
  },
  {
    Name: 'St. Monica Catholic Women Org',
    icon: Users,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'womens group',
  },
  {
    Name: 'Youth Ministry (CYA)',
    icon: Users,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'youth group meeting',
  },
  {
    Name: 'Community Service Group',
    icon: Heart,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'volunteers working',
  },
  {
    Name: 'Bible Study Group',
    icon: Users,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'bible study',
  },
];

export const teamMembers: Omit<TeamMember, 'id' | 'Description'>[] = [
  {
    Name: 'Fr. John Doe',
    Title: 'Parish Priest',
    avatar: 'JD',
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'priest portrait',
  },
  {
    Name: 'Fr. Peter Pan',
    Title: 'Assistant Priest',
    avatar: 'PP',
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'priest smiling',
  },
  {
    Name: 'Jane Smith',
    Title: 'Parish Secretary',
    avatar: 'JS',
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'woman portrait',
  },
  {
    Name: 'Michael Brown',
    Title: 'Youth Coordinator',
    avatar: 'MB',
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'man portrait',
  },
  {
    Name: 'Emily White',
    Title: 'Music Director',
    avatar: 'EW',
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'woman professional',
  },
  {
    Name: 'David Green',
    Title: 'Finance Committee Chair',
    avatar: 'DG',
    imageUrl: 'https://placehold.co/100x100.png',
    aiHint: 'man professional',
  },
];
