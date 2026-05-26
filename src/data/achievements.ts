import { Achievement } from '@/types';

export const achievements: Achievement[] = [
  { id: 'ach-1', title: '初次启程', description: '完成第一个课程单元', icon: 'Rocket', condition: { type: 'units_completed', threshold: 1 }, unlocked: false },
  { id: 'ach-2', title: '坚持不懈', description: '连续打卡7天', icon: 'Flame', condition: { type: 'streak_days', threshold: 7 }, unlocked: false },
  { id: 'ach-3', title: '学习达人', description: '累计学习100小时', icon: 'Clock', condition: { type: 'total_minutes', threshold: 6000 }, unlocked: false },
  { id: 'ach-4', title: '词汇大师', description: '掌握500个单词', icon: 'BookOpen', condition: { type: 'words_mastered', threshold: 500 }, unlocked: false },
  { id: 'ach-5', title: '语法专家', description: '完成100道语法题', icon: 'Pencil', condition: { type: 'grammar_completed', threshold: 100 }, unlocked: false },
  { id: 'ach-6', title: '听力高手', description: '完成50次听力训练', icon: 'Headphones', condition: { type: 'listening_completed', threshold: 50 }, unlocked: false },
  { id: 'ach-7', title: '演讲达人', description: '完成50次口语训练', icon: 'Mic', condition: { type: 'speaking_completed', threshold: 50 }, unlocked: false },
  { id: 'ach-8', title: '社交之星', description: '发布20条社区动态', icon: 'MessageCircle', condition: { type: 'posts_created', threshold: 20 }, unlocked: false },
  { id: 'ach-9', title: '全能学者', description: '完成全部四种类型的课程', icon: 'Trophy', condition: { type: 'all_types_completed', threshold: 1 }, unlocked: false },
  { id: 'ach-10', title: '三十天挑战', description: '连续打卡30天', icon: 'Star', condition: { type: 'streak_days', threshold: 30 }, unlocked: false },
  { id: 'ach-11', title: '日语初心者', description: '完成日语A1课程', icon: 'Languages', condition: { type: 'course_completed', threshold: 1 }, unlocked: false },
  { id: 'ach-12', title: '百词斩', description: '单日学习100个单词', icon: 'Zap', condition: { type: 'daily_words', threshold: 100 }, unlocked: false },
];