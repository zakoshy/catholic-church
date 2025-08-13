
import type { LucideIcon } from 'lucide-react';

export interface Event {
  id: string;
  Title: string;
  Date: string; // Will be used for date and time
  Description: string;
  // The following fields are not in the new schema, but kept for potential future use.
  // They will be handled gracefully in the UI.
  Location?: string;
  image?: string;
  aiHint?: string;
}

export interface Community {
  id: string;
  Name: string;
  Description: string;
  Location: string;
  Leader: string;
  Phone: string;
  // These fields are from the old structure and will be provided with defaults.
  icon: LucideIcon;
  image: string;
  aiHint: string;
}

export interface TeamMember {
  id:string;
  Name: string;
  Title: string;
  Description: string;
  // These fields are from the old structure and will be provided with defaults.
  avatar: string;
  imageUrl: string;
  aiHint: string;
}
