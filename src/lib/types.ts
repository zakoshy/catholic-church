
import type { LucideIcon } from 'lucide-react';

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  aiHint: string;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  image: string;
  aiHint: string;
  locality: string;
  leaderName: string;
  leaderPhone: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  imageUrl: string;
  aiHint: string;
}
