import { create } from 'zustand';
import { Progress, LessonType, DailyActivity, Achievement } from '@/types';
import { achievements as achievementsData } from '@/data/achievements';

interface LearnState {
  progress: Progress[];
  dailyActivities: DailyActivity[];
  achievements: Achievement[];
  todayMinutes: number;

  loadFromStorage: () => void;
  saveToStorage: () => void;

  startLesson: (lessonId: string) => void;
  completeLesson: (lessonId: string, score: number) => void;
  getLessonProgress: (lessonId: string) => Progress | undefined;
  getUnitProgress: (unitLessons: string[]) => number;

  addDailyActivity: (minutes: number) => void;
  getDailyActivities: (year: number, month: number) => DailyActivity[];

  checkAchievements: () => Achievement[];
  getTotalCompletedLessons: () => number;
  getCompletedByType: (type: LessonType) => number;
  getTotalXP: () => number;
}

const STORAGE_KEY = 'lingbridge_learn';

export const useLearnStore = create<LearnState>((set, get) => ({
  progress: [],
  dailyActivities: [],
  achievements: achievementsData.map(a => ({ ...a, unlocked: false })),
  todayMinutes: 0,

  loadFromStorage: () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      set({
        progress: data.progress || [],
        dailyActivities: data.dailyActivities || [],
        achievements: data.achievements || achievementsData.map(a => ({ ...a, unlocked: false })),
        todayMinutes: data.todayMinutes || 0,
      });
    }
  },

  saveToStorage: () => {
    const state = get();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      progress: state.progress,
      dailyActivities: state.dailyActivities,
      achievements: state.achievements,
      todayMinutes: state.todayMinutes,
    }));
  },

  startLesson: (lessonId) => {
    const { progress } = get();
    const existing = progress.find(p => p.lessonId === lessonId);
    if (!existing) {
      const newProgress: Progress = {
        id: `prog-${lessonId}`,
        userId: 'current',
        lessonId,
        status: 'in_progress',
        score: 0,
        completedAt: null,
      };
      set({ progress: [...progress, newProgress] });
      get().saveToStorage();
    } else if (existing.status !== 'completed') {
      set({
        progress: progress.map(p =>
          p.lessonId === lessonId ? { ...p, status: 'in_progress' as const } : p
        ),
      });
      get().saveToStorage();
    }
  },

  completeLesson: (lessonId, score) => {
    const { progress, dailyActivities, todayMinutes } = get();
    const newMinutes = todayMinutes + 15;
    const today = new Date().toISOString().split('T')[0];

    const existingActivity = dailyActivities.find(a => a.date === today);
    const updatedActivities = existingActivity
      ? dailyActivities.map(a => a.date === today ? { ...a, minutes: a.minutes + 15 } : a)
      : [...dailyActivities, { date: today, minutes: 15 }];

    const updatedProgress = progress.find(p => p.lessonId === lessonId)
      ? progress.map(p =>
          p.lessonId === lessonId
            ? { ...p, status: 'completed' as const, score, completedAt: new Date().toISOString() }
            : p
        )
      : [...progress, {
          id: `prog-${lessonId}`,
          userId: 'current',
          lessonId,
          status: 'completed' as const,
          score,
          completedAt: new Date().toISOString(),
        }];

    set({ progress: updatedProgress, dailyActivities: updatedActivities, todayMinutes: newMinutes });
    get().saveToStorage();
    get().checkAchievements();
  },

  getLessonProgress: (lessonId) => {
    return get().progress.find(p => p.lessonId === lessonId);
  },

  getUnitProgress: (unitLessons) => {
    const { progress } = get();
    if (unitLessons.length === 0) return 0;
    const completed = unitLessons.filter(id =>
      progress.find(p => p.lessonId === id && p.status === 'completed')
    ).length;
    return Math.round((completed / unitLessons.length) * 100);
  },

  addDailyActivity: (minutes) => {
    const today = new Date().toISOString().split('T')[0];
    const { dailyActivities, todayMinutes } = get();
    const existing = dailyActivities.find(a => a.date === today);
    set({
      dailyActivities: existing
        ? dailyActivities.map(a => a.date === today ? { ...a, minutes: a.minutes + minutes } : a)
        : [...dailyActivities, { date: today, minutes }],
      todayMinutes: todayMinutes + minutes,
    });
    get().saveToStorage();
  },

  getDailyActivities: (year, month) => {
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
    return get().dailyActivities.filter(a => a.date.startsWith(prefix));
  },

  checkAchievements: () => {
    const { progress, achievements, dailyActivities } = get();
    let updated = false;
    const newAchievements = achievements.map(a => {
      if (a.unlocked) return a;
      let shouldUnlock = false;
      const completedCount = progress.filter(p => p.status === 'completed').length;

      switch (a.condition.type) {
        case 'units_completed':
          shouldUnlock = completedCount >= a.condition.threshold;
          break;
        case 'total_minutes':
          const totalMin = dailyActivities.reduce((sum, d) => sum + d.minutes, 0);
          shouldUnlock = totalMin >= a.condition.threshold;
          break;
        case 'all_types_completed': {
          const types = new Set(progress.filter(p => p.status === 'completed').map(p => {
            const parts = p.lessonId.split('-');
            return parts[parts.length - 1] === 'vocab' ? 'vocabulary' :
                   parts[parts.length - 1] === 'grammar' ? 'grammar' :
                   parts[parts.length - 1] === 'speaking' ? 'speaking' :
                   parts[parts.length - 1] === 'listening' ? 'listening' : '';
          }));
          shouldUnlock = types.size >= 4;
          break;
        }
      }

      if (shouldUnlock) {
        updated = true;
        return { ...a, unlocked: true };
      }
      return a;
    });

    if (updated) {
      set({ achievements: newAchievements });
      get().saveToStorage();
    }
    return newAchievements;
  },

  getTotalCompletedLessons: () => {
    return get().progress.filter(p => p.status === 'completed').length;
  },

  getCompletedByType: (type) => {
    return get().progress.filter(p =>
      p.status === 'completed' &&
      (p.lessonId.includes(type) || p.lessonId.endsWith(type))
    ).length;
  },

  getTotalXP: () => {
    return get().progress
      .filter(p => p.status === 'completed')
      .reduce((sum, p) => sum + (p.score || 0) * 10, 0);
  },
}));