import { create } from 'zustand';
import { User, Language } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (email: string, nickname: string, password: string, targetLanguage: Language) => boolean;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  loadFromStorage: () => void;
}

const STORAGE_KEY = 'lingbridge_user';

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,

  login: (email, password) => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const user: User = JSON.parse(stored);
      if (user.email === email) {
        set({ user, isAuthenticated: true });
        return true;
      }
    }
    return false;
  },

  register: (email, nickname, password, targetLanguage) => {
    const user: User = {
      id: `u-${Date.now()}`,
      email,
      nickname,
      avatar: '',
      targetLanguage,
      level: 'A1',
      totalXP: 0,
      streakDays: 0,
      dailyGoalMinutes: 30,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    set({ user, isAuthenticated: true });
    return true;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  updateUser: (updates) => {
    const current = get().user;
    if (!current) return;
    const updated = { ...current, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    set({ user: updated });
  },

  loadFromStorage: () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const user: User = JSON.parse(stored);
      set({ user, isAuthenticated: true });
    }
  },
}));