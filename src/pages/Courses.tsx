import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, BarChart3, Clock, BookOpen } from 'lucide-react';
import Card from '@/components/ui/Card';
import { courses, units } from '@/data/courses';
import { useAuthStore } from '@/store/authStore';
import { useLearnStore } from '@/store/learnStore';
import { Language } from '@/types';

const languageTabs: { key: Language; label: string; flag: string }[] = [
  { key: 'english', label: '英语', flag: '🇬🇧' },
  { key: 'japanese', label: '日语', flag: '🇯🇵' },
  { key: 'korean', label: '韩语', flag: '🇰🇷' },
];

const levelColors: Record<string, string> = {
  A1: '#0f9b8e', A2: '#0f9b8e',
  B1: '#f0a500', B2: '#f0a500',
  C1: '#e94560', C2: '#e94560',
};

export default function Courses() {
  const [activeLang, setActiveLang] = useState<Language>('english');
  const user = useAuthStore(s => s.user);
  const { progress, loadFromStorage } = useLearnStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  useEffect(() => {
    if (user) setActiveLang(user.targetLanguage);
  }, [user]);

  const getCourseProgress = (courseId: string) => {
    const courseUnits = units[courseId] || [];
    if (courseUnits.length === 0) return 0;
    let totalLessons = 0;
    let completedLessons = 0;
    courseUnits.forEach(u => {
      u.modules.forEach(m => {
        totalLessons++;
        const lessonId = `${u.id}-${m === 'vocabulary' ? 'vocab' : m}`;
        const p = progress.find(pr => pr.lessonId === lessonId);
        if (p?.status === 'completed') completedLessons++;
      });
    });
    return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">课程中心</h1>
        <p className="text-white/40 mt-1">选择语种和等级，开始你的学习之旅</p>
      </div>

      <div className="flex gap-2 p-1 bg-white/[0.03] rounded-xl w-fit">
        {languageTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveLang(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeLang === tab.key
                ? 'bg-[#e94560] text-white shadow-lg shadow-[#e94560]/20'
                : 'text-white/40 hover:text-white/70'
            }`}
          >
            <span>{tab.flag}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeLang}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-4"
        >
          {(courses[activeLang] || []).map((course, i) => {
            const progressPct = getCourseProgress(course.id);
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link to={`/courses/${activeLang}/${course.level.toLowerCase()}`}>
                  <Card hover className="flex items-center gap-6">
                    <div className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden bg-gradient-to-br from-white/[0.04] to-transparent">
                      <img
                        src={course.coverImage}
                        alt={course.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="px-2 py-0.5 rounded-md text-xs font-bold"
                          style={{ backgroundColor: `${levelColors[course.level]}20`, color: levelColors[course.level] }}
                        >
                          {course.level}
                        </span>
                        <span className="text-xs text-white/30 flex items-center gap-1">
                          <BookOpen size={12} />
                          {course.unitCount} 个单元
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-1">{course.title}</h3>
                      <p className="text-sm text-white/40 line-clamp-2 mb-3">{course.description}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden max-w-[200px]">
                          <div
                            className="h-full bg-gradient-to-r from-[#e94560] to-[#0f9b8e] rounded-full transition-all"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                        <span className="text-xs text-white/30">{progressPct}%</span>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-white/20 flex-shrink-0" />
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}