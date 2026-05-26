import { create } from 'zustand';
import { Language } from '@/types';

interface UIState {
  selectedLanguage: Language;
  sidebarCollapsed: boolean;
  setSelectedLanguage: (lang: Language) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  selectedLanguage: 'english',
  sidebarCollapsed: false,

  setSelectedLanguage: (lang) => set({ selectedLanguage: lang }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
}));