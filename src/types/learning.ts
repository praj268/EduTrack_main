export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface LearningPlan {
  id: string;
  userId: string;
  subject: string;
  duration: number;
  startDate: Date;
  syllabus: SyllabusItem[];
  createdAt: Date;
}

export interface SyllabusItem {
  day: number;
  topic: string;
  description?: string;
  resources?: Resource[];
}

export interface Resource {
  title: string;
  url: string;
  type: 'video' | 'article' | 'pdf' | 'practice';
}

export interface Progress {
  id: string;
  userId: string;
  planId: string;
  day: number;
  completed: boolean;
  completedAt?: Date;
  streak: number;
}

export interface UserNote {
  id: string;
  userId: string;
  planId: string;
  day: number;
  content: string;
  updatedAt: Date;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  createdAt: Date;
  currentStreak: number;
  longestStreak: number;
}