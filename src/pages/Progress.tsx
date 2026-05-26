import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, BookOpen, Mic, Headphones, FileText, Target, Flame } from 'lucide-react';
import Card from '@/components/ui/Card';
import Heatmap from '@/components/ui/Heatmap';
import RadarChart from '@/components/ui/RadarChart';
import { useLearnStore } from '@/store/learnStore';
import { useAuthStore } from '@/store/authStore';

export default function Progress() {
  const user = useAuthStore(s => s.user);
  const { progress, dailyActivities, loadFromStorage } = useLearnStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  const now = new Date();
  const completedLessons = progress.filter(p => p.status === 'completed').length;
  const totalMinutes = dailyActivities.reduce((sum, d) => sum + d.minutes, 0);
  const vocabCompleted = progress.filter(p => p.status === 'completed' && p.lessonId.includes('vocab')).length;
  const grammarCompleted = progress.filter(p => p.status === 'completed' && p.lessonId.includes('grammar')).length;
  const speakingCompleted = progress.filter(p => p.status === 'completed' && p.lessonId.includes('speaking')).length;
  const listeningCompleted = progress.filter(p => p.status === 'completed' && p.lessonId.includes('listening')).length;

  const radarData = [
    { label: '词汇', value: Math.min(vocabCompleted * 20, 100) },
    { label: '语法', value: Math.min(grammarCompleted * 20, 100) },
    { label: '听力', value: Math.min(listeningCompleted * 20, 100) },
    { label: '口语', value: Math.min(speakingCompleted * 20, 100) },
    { label: '阅读', value: Math.min(vocabCompleted * 15, 100) },
    { label: '写作', value: Math.min(grammarCompleted * 15, 100) },
  ];

  const stats = [
    { icon: Clock, label: '累计学习', value: `${Math.round(totalMinutes / 60)}小时`, color: '#e94560' },
    { icon: BookOpen, label: '完成课时', value: `${completedLessons}节`, color: '#0f9b8e' },
    { icon: Target, label: '掌握单词', value: `${completedLessons * 8}个`, color: '#f0a500' },
    { icon: Flame, label: '活跃天数', value: `${dailyActivities.length}天`, color: '#7c3aed' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">学习进度</h1>
        <p className="text-white/40 mt-1">追踪你的学习数据，见证每一步成长</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="text-center py-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${stat.color}15` }}>
                <stat.icon size={18} style={{ color: stat.color }} />
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-white/40 mt-1">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold text-white mb-6">学习热力图</h2>
          <div className="overflow-x-auto">
            <Heatmap
              activities={dailyActivities}
              year={now.getFullYear()}
              month={now.getMonth()}
            />
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-white mb-2">能力雷达</h2>
          <div className="flex justify-center">
            <RadarChart data={radarData} size={260} />
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-white mb-6">模块统计</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: BookOpen, label: '词汇', value: vocabCompleted, color: '#e94560' },
            { icon: FileText, label: '语法', value: grammarCompleted, color: '#f0a500' },
            { icon: Mic, label: '口语', value: speakingCompleted, color: '#0f9b8e' },
            { icon: Headphones, label: '听力', value: listeningCompleted, color: '#7c3aed' },
          ].map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${item.color}15` }}>
                <item.icon size={18} style={{ color: item.color }} />
              </div>
              <p className="text-xl font-bold text-white">{item.value}</p>
              <p className="text-xs text-white/40">{item.label}练习完成</p>
            </motion.div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}