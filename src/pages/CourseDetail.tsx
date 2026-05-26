import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Mic, FileText, Headphones, ChevronRight, Play, CheckCircle2 } from 'lucide-react';
import Card from '@/components/ui/Card';
import { courses, units } from '@/data/courses';
import { useLearnStore } from '@/store/learnStore';
import { Language, Level, LessonType } from '@/types';

const moduleIcons: Record<LessonType, typeof BookOpen> = {
  vocabulary: BookOpen,
  grammar: FileText,
  speaking: Mic,
  listening: Headphones,
};

const moduleLabels: Record<LessonType, string> = {
  vocabulary: '单词记忆',
  grammar: '语法练习',
  speaking: '口语跟读',
  listening: '听力训练',
};

const moduleColors: Record<LessonType, string> = {
  vocabulary: '#e94560',
  grammar: '#f0a500',
  speaking: '#0f9b8e',
  listening: '#7c3aed',
};

export default function CourseDetail() {
  const { lang, level } = useParams<{ lang: string; level: string }>();
  const { progress, loadFromStorage } = useLearnStore();

  const language = lang as Language;
  const levelKey = level?.toUpperCase() as Level;
  const courseId = `${lang}-${level}`;
  const course = (courses[language] || []).find(c => c.level === levelKey);
  const courseUnits = units[courseId] || [];

  const getLessonProgress = (unitId: string, module: LessonType) => {
    const lessonId = `${unitId}-${module === 'vocabulary' ? 'vocab' : module}`;
    const p = progress.find(pr => pr.lessonId === lessonId);
    return p?.status === 'completed';
  };

  if (!course) {
    return (
      <div className="text-center py-20">
        <p className="text-white/40">课程未找到</p>
        <Link to="/courses" className="text-[#e94560] mt-4 inline-block">返回课程中心</Link>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <Link to="/courses" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors">
        <ArrowLeft size={16} />
        <span className="text-sm">返回课程列表</span>
      </Link>

      <div className="flex items-start gap-6">
        <div className="flex-shrink-0 w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden bg-gradient-to-br from-white/[0.04] to-transparent">
          <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-[#e94560]/20 text-[#e94560]">{course.level}</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">{course.title}</h1>
          <p className="text-white/40 leading-relaxed max-w-lg">{course.description}</p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-white">课程单元</h2>
        {courseUnits.map((unit, i) => (
          <motion.div
            key={unit.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center text-sm font-bold text-white/40">
                  {i + 1}
                </div>
                <h3 className="font-medium text-white">{unit.title}</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {unit.modules.map((module) => {
                  const IconComp = moduleIcons[module];
                  const isCompleted = getLessonProgress(unit.id, module);
                  return (
                    <Link
                      key={`${unit.id}-${module}`}
                      to={`/learn/${courseId}/${unit.id}?module=${module}`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`flex items-center gap-2 p-3 rounded-xl border transition-all ${
                          isCompleted
                            ? 'bg-[#0f9b8e]/5 border-[#0f9b8e]/20'
                            : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12]'
                        }`}
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${moduleColors[module]}15` }}
                        >
                          <IconComp size={14} style={{ color: moduleColors[module] }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-white/70 truncate">{moduleLabels[module]}</p>
                        </div>
                        {isCompleted ? (
                          <CheckCircle2 size={14} className="text-[#0f9b8e] flex-shrink-0" />
                        ) : (
                          <ChevronRight size={14} className="text-white/20 flex-shrink-0" />
                        )}
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}