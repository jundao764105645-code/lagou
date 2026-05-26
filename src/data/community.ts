import { Post, Comment, LeaderboardEntry } from '@/types';

export const mockPosts: Post[] = [
  {
    id: 'p1', userId: 'u2', userNickname: '日语学习者小王', userAvatar: '',
    content: '今天完成了日语A1第一单元！五十音图终于全部记住了，太开心了🎉',
    type: 'checkin', tags: ['日语', '打卡'], likes: 24, liked: false, comments: 5,
    createdAt: '2026-05-27T09:30:00Z',
  },
  {
    id: 'p2', userId: 'u3', userNickname: '英语达人Lisa', userAvatar: '',
    content: '分享一个英语学习小技巧：每天早晨大声朗读10分钟，对口语提升特别有帮助！',
    type: 'discussion', tags: ['英语', '学习方法'], likes: 56, liked: false, comments: 12,
    createdAt: '2026-05-27T08:15:00Z',
  },
  {
    id: 'p3', userId: 'u4', userNickname: '韩流粉丝', userAvatar: '',
    content: '终于拿到"坚持不懈"成就了！连续打卡7天，继续加油💪',
    type: 'achievement', tags: ['成就', '韩语'], likes: 18, liked: false, comments: 3,
    createdAt: '2026-05-26T22:00:00Z',
  },
  {
    id: 'p4', userId: 'u5', userNickname: '多语种挑战者', userAvatar: '',
    content: '有没有同时学日语和韩语的朋友？感觉语法上有很多相似之处，大家可以一起交流！',
    type: 'discussion', tags: ['日语', '韩语', '交流'], likes: 32, liked: false, comments: 15,
    createdAt: '2026-05-26T18:45:00Z',
  },
  {
    id: 'p5', userId: 'u6', userNickname: '英语小白', userAvatar: '',
    content: '英语A2课程进行中，餐厅点餐这个单元太实用了！',
    type: 'checkin', tags: ['英语', '打卡'], likes: 10, liked: false, comments: 2,
    createdAt: '2026-05-26T15:20:00Z',
  },
];

export const mockComments: Record<string, Comment[]> = {
  'p1': [
    { id: 'c1', postId: 'p1', userId: 'u3', userNickname: '英语达人Lisa', userAvatar: '', content: '恭喜！五十音图是基础，加油！', createdAt: '2026-05-27T10:00:00Z' },
    { id: 'c2', postId: 'p1', userId: 'u4', userNickname: '韩流粉丝', userAvatar: '', content: '一起努力！', createdAt: '2026-05-27T10:30:00Z' },
  ],
  'p2': [
    { id: 'c3', postId: 'p2', userId: 'u2', userNickname: '日语学习者小王', userAvatar: '', content: '好方法！我也试试', createdAt: '2026-05-27T09:00:00Z' },
  ],
};

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, userId: 'u3', nickname: '英语达人Lisa', avatar: '', xp: 12500, streakDays: 45 },
  { rank: 2, userId: 'u5', nickname: '多语种挑战者', avatar: '', xp: 10200, streakDays: 30 },
  { rank: 3, userId: 'u7', nickname: '日语高手田中', avatar: '', xp: 9800, streakDays: 28 },
  { rank: 4, userId: 'u2', nickname: '日语学习者小王', avatar: '', xp: 7200, streakDays: 14 },
  { rank: 5, userId: 'u4', nickname: '韩流粉丝', avatar: '', xp: 6500, streakDays: 10 },
  { rank: 6, userId: 'u8', nickname: '韩语小天才', avatar: '', xp: 5400, streakDays: 8 },
  { rank: 7, userId: 'u6', nickname: '英语小白', avatar: '', xp: 3200, streakDays: 5 },
  { rank: 8, userId: 'u9', nickname: '语言爱好者', avatar: '', xp: 2100, streakDays: 3 },
];