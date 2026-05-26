import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Mic, FileText, Headphones, TrendingUp, Flame, Clock, Zap, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import ProgressRing from '@/components/ui/ProgressRing';
import { useAuthStore } from '@/store/authStore';
import { useLearnStore } from '@/store/learnStore';
import { courses } from '@/data/courses';
import { Language } from '@/types';

const quickActions = [
  { icon: BookOpen, label: '单词复习', desc: '快速回顾已学单词', color: '#e94560', path: '/courses' },
  { icon: Mic, label: '口语练习', desc: '每日一句跟读训练', color: '#0f9b8e', path: '/courses' },
  { icon: FileText, label: '语法卡片', desc: '常用语法速查', color: '#f0a500', path: '/courses' },
];

const languageNames: Record<Language, string> = { english: '英语', japanese: '日语', korean: '韩语' };

export default function Home() {
  const user = useAuthStore(s => s.user);
  const { todayMinutes, progress, dailyActivities, achievements, loadFromStorage } = useLearnStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  if (!user) return null;

  const completedLessons = progress.filter(p => p.status === 'completed').length;
  const totalWordsLearned = completedLessons * 8;
  const unlockedAchievements = achievements.filter(a => a.unlocked).length;
  const totalMinutes = dailyActivities.reduce((sum, d) => sum + d.minutes, 0);
  const streakDays = user.streakDays || dailyActivities.length;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">
          你好，{user.nickname} 👋
        </h1>
        <p className="text-white/40 mt-1">继续你的{languageNames[user.targetLanguage]}学习之旅</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Clock, label: '今日学习', value: `${todayMinutes}分钟`, color: '#e94560' },
          { icon: Flame, label: '连续打卡', value: `${streakDays}天`, color: '#f0a500' },
          { icon: BookOpen, label: '掌握单词', value: `${totalWordsLearned}个`, color: '#0f9b8e' },
          { icon: TrendingUp, label: '累计学习', value: `${Math.round(totalMinutes / 60)}小时`, color: '#7c3aed' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                <stat.icon size={20} style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-white/40">{stat.label}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">学习进度</h2>
              <ProgressRing progress={Math.min(completedLessons * 5, 100)} size={80} strokeWidth={6}>
                <span className="text-sm font-bold text-white">{completedLessons * 5}%</span>
              </ProgressRing>
            </div>
            <div className="space-y-3">
              {courses[user.targetLanguage]?.slice(0, 3).map((course, i) => {
                const courseProgress = progress.filter(p => p.status === 'completed').length >= (i + 1) * 2 ? 100 : progress.filter(p => p.status === 'completed').length >= i * 2 ? 50 : 0;
                return (
                  <Link key={course.id} to={`/courses/${user.targetLanguage}/${course.level.toLowerCase()}`}>
                    <motion.div whileHover={{ x: 4 }} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.04] transition-colors group">
                      <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center text-sm font-bold text-white/40">
                        {course.level}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white font-medium truncate">{course.title}</p>
                        <div className="mt-1.5 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${courseProgress}%` }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="h-full bg-gradient-to-r from-[#e94560] to-[#0f9b8e] rounded-full"
                          />
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-white/20 group-hover:text-white/40 transition-colors" />
                    </motion.div>
                  </Link>
                );
              })}
            </div>
            <Link
              to="/courses"
              className="mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.03] text-sm text-white/40 hover:text-white hover:bg-white/[0.06] transition-colors border border-white/[0.06]"
            >
              查看全部课程 <ChevronRight size={14} />
            </Link>
          </Card>
        </div>

        <Card>
          <h2 className="text-lg font-semibold text-white mb-6">快捷练习</h2>
          <div className="space-y-3">
            {quickActions.map((action) => (
              <Link key={action.label} to={action.path}>
                <motion.div
                  whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.04)' }}
                  className="flex items-center gap-3 p-3 rounded-xl transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${action.color}15` }}>
                    <action.icon size={18} style={{ color: action.color }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{action.label}</p>
                    <p className="text-xs text-white/30">{action.desc}</p>
                  </div>
                  <ChevronRight size={14} className="text-white/10 group-hover:text-white/30" />
                </motion.div>
              </Link>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-white/30">成就进度</span>
              <span className="text-xs text-[#e94560]">{unlockedAchievements}/{achievements.length}</span>
            </div>
            <div className="flex gap-1">
              {achievements.slice(0, 6).map((a) => (
                <motion.div
                  key={a.id}
                  whileHover={{ scale: 1.2 }}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs ${
                    a.unlocked ? 'bg-[#0f9b8e]/20 text-[#0f9b8e]' : 'bg-white/[0.04] text-white/15'
                  }`}
                  title={a.unlocked ? a.title : '???'}
                >
                  <Zap size={12} />
                </motion.div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}