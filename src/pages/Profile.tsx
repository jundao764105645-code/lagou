import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Settings, LogOut, Trophy, Lock, ChevronRight, Mail, Target, Clock } from 'lucide-react';
import Card from '@/components/ui/Card';
import { useAuth } from '@/hooks/useAuth';
import { useLearnStore } from '@/store/learnStore';
import { Language } from '@/types';

const languageNames: Record<Language, string> = { english: '英语', japanese: '日语', korean: '韩语' };

export default function Profile() {
  const { user, logout } = useAuth();
  const { achievements, progress, dailyActivities, loadFromStorage } = useLearnStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  if (!user) return null;

  const completedLessons = progress.filter(p => p.status === 'completed').length;
  const totalMinutes = dailyActivities.reduce((sum, d) => sum + d.minutes, 0);
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-2xl">
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#e94560]/10 via-transparent to-[#0f9b8e]/10" />
        <div className="relative flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#e94560] to-[#0f9b8e] flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-[#e94560]/20 flex-shrink-0">
            {user.nickname.charAt(0)}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white">{user.nickname}</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="flex items-center gap-1 text-xs text-white/40">
                <Mail size={12} /> {user.email}
              </span>
            </div>
            <div className="flex items-center gap-3 mt-2">
              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[#e94560]/20 text-[#e94560]">
                {languageNames[user.targetLanguage]}
              </span>
              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[#0f9b8e]/20 text-[#0f9b8e]">
                Lv.{Math.floor(user.totalXP / 1000) + 1}
              </span>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Clock, label: '学习时长', value: `${Math.round(totalMinutes / 60)}h`, color: '#e94560' },
          { icon: Target, label: '完成课时', value: `${completedLessons}`, color: '#0f9b8e' },
          { icon: Trophy, label: '获得成就', value: `${unlockedCount}`, color: '#f0a500' },
        ].map((stat) => (
          <Card key={stat.label} className="text-center py-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${stat.color}15` }}>
              <stat.icon size={14} style={{ color: stat.color }} />
            </div>
            <p className="text-lg font-bold text-white">{stat.value}</p>
            <p className="text-[10px] text-white/40">{stat.label}</p>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <Trophy size={18} className="text-[#f0a500]" />
          成就徽章
        </h2>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
          {achievements.map((ach) => (
            <motion.div
              key={ach.id}
              whileHover={{ scale: 1.1 }}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer transition-all ${
                ach.unlocked
                  ? 'bg-[#0f9b8e]/10 border border-[#0f9b8e]/20'
                  : 'bg-white/[0.02] border border-white/[0.06] opacity-40'
              }`}
              title={ach.unlocked ? ach.description : '未解锁'}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                ach.unlocked ? 'bg-[#0f9b8e]/20' : 'bg-white/[0.04]'
              }`}>
                {ach.unlocked ? (
                  <Trophy size={18} className="text-[#0f9b8e]" />
                ) : (
                  <Lock size={16} className="text-white/15" />
                )}
              </div>
              <span className={`text-[10px] text-center leading-tight ${ach.unlocked ? 'text-white/70' : 'text-white/20'}`}>
                {ach.title}
              </span>
            </motion.div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Settings size={18} className="text-white/40" />
          学习设置
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm text-white/80">每日学习目标</p>
              <p className="text-xs text-white/30">完成设定的每日学习时长</p>
            </div>
            <span className="text-sm text-white font-medium">{user.dailyGoalMinutes} 分钟</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm text-white/80">目标语言</p>
              <p className="text-xs text-white/30">当前学习的主要语言</p>
            </div>
            <span className="text-sm text-white font-medium">{languageNames[user.targetLanguage]}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm text-white/80">当前等级</p>
              <p className="text-xs text-white/30">基于你完成课程的等级</p>
            </div>
            <span className="text-sm text-white font-medium">{user.level}</span>
          </div>
        </div>
      </Card>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={logout}
        className="w-full py-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-medium hover:bg-red-500/20 transition-colors flex items-center justify-center gap-2"
      >
        <LogOut size={16} />
        退出登录
      </motion.button>
    </motion.div>
  );
}