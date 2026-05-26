export type Language = 'english' | 'japanese' | 'korean';
export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type LessonType = 'vocabulary' | 'grammar' | 'speaking' | 'listening';
export type LessonStatus = 'not_started' | 'in_progress' | 'completed';

export interface User {
  id: string;
  email: string;
  nickname: string;
  avatar: string;
  targetLanguage: Language;
  level: Level;
  totalXP: number;
  streakDays: number;
  dailyGoalMinutes: number;
  createdAt: string;
}

export interface Course {
  id: string;
  language: Language;
  level: Level;
  title: string;
  description: string;
  coverImage: string;
  unitCount: number;
}

export interface Unit {
  id: string;
  courseId: string;
  title: string;
  orderIndex: number;
  modules: LessonType[];
}

export interface Lesson {
  id: string;
  unitId: string;
  type: LessonType;
  title: string;
  content: VocabularyContent | GrammarContent | SpeakingContent | ListeningContent;
}

export interface VocabularyContent {
  words: Array<{
    id: string;
    word: string;
    pronunciation: string;
    meaning: string;
    example: string;
    exampleTranslation: string;
  }>;
}

export interface GrammarContent {
  explanation: string;
  questions: Array<{
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    hint: string;
  }>;
}

export interface SpeakingContent {
  sentences: Array<{
    id: string;
    original: string;
    pronunciation: string;
    translation: string;
  }>;
}

export interface ListeningContent {
  questions: Array<{
    id: string;
    type: 'choice' | 'fill';
    question: string;
    options?: string[];
    correctAnswer: string;
  }>;
}

export interface Progress {
  id: string;
  userId: string;
  lessonId: string;
  status: LessonStatus;
  score: number;
  completedAt: string | null;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: { type: string; threshold: number };
  unlocked: boolean;
}

export interface Post {
  id: string;
  userId: string;
  userNickname: string;
  userAvatar: string;
  content: string;
  type: 'checkin' | 'achievement' | 'discussion';
  tags: string[];
  likes: number;
  liked: boolean;
  comments: number;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userNickname: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

export interface DailyActivity {
  date: string;
  minutes: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  nickname: string;
  avatar: string;
  xp: number;
  streakDays: number;
}