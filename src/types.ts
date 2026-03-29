export interface Program {
  id: string;
  university: string;
  title: string;
  degreeType: 'Bachelor' | 'Master' | 'Doctorate';
  tuition: string;
  intake: string;
  tags?: string[];
  students?: string[];
  isElite?: boolean;
}

export interface Destination {
  id: string;
  name: string;
  imageUrl: string;
  universityCount?: string;
  description?: string;
  visaInfo?: string;
}

export interface TimelineStep {
  id: string;
  title: string;
  date?: string;
  status: 'completed' | 'active' | 'pending';
  description?: string;
  icon?: string;
}

export interface Notification {
  id: string;
  title: string;
  content: string;
  time: string;
  type: 'mail' | 'assignment';
}
