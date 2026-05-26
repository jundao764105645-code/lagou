import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { lessons } from '@/data/lessons';
import { useLearnStore } from '@/store/learnStore';
import { LessonType } from '@/types';
import VocabularyCard from '@/components/learn/VocabularyCard';
import GrammarQuiz from '@/components/learn/GrammarQuiz';
import SpeakingPractice from '@/components/learn/SpeakingPractice';
import ListeningExercise from '@/components/learn/ListeningExercise';
import { VocabularyContent, GrammarContent, SpeakingContent, ListeningContent } from '@/types';

const tabConfig: Record<LessonType, { label: string; color: string }> = {
  vocabulary: { label: '单词', color: '#e94560' },
  grammar: { label: '语法', color: '#f0a500' },
  speaking: { label: '口语', color: '#0f9b8e' },
  listening: { label: '听力', color: '#7c3aed' },
};

export default function Learn() {
  const { courseId, unitId } = useParams<{ courseId: string; unitId: string }>();
  const [searchParams] = useSearchParams();
  const initialModule = (searchParams.get('module') as LessonType) || 'vocabulary';
  const [activeModule, setActiveModule] = useState<LessonType>(initialModule);
  const { completeLesson, startLesson } = useLearnStore();

  const unitLessons = lessons[unitId || ''] || [];
  const currentLesson = unitLessons.find(l => l.type === activeModule);

  const handleComplete = (score: number) => {
    if (currentLesson) {
      completeLesson(currentLesson.id, score);
    }
  };

  if (!unitId || unitLessons.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-white/40">课程内容未找到</p>
        <Link to="/courses" className="text-[#e94560] mt-4 inline-block">返回课程中心</Link>
      </div>
    );
  }

  const availableModules = [...new Set(unitLessons.map(l => l.type))];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Link
        to={`/courses/${courseId?.split('-')[0]}/${courseId?.split('-')[1]}`}
        className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors"
      >
        <ArrowLeft size={16} />
        <span className="text-sm">返回课程</span>
      </Link>

      <div className="flex gap-2 p-1 bg-white/[0.03] rounded-xl w-fit">
        {availableModules.map((mod) => {
          const config = tabConfig[mod];
          return (
            <button
              key={mod}
              onClick={() => setActiveModule(mod)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeModule === mod
                  ? 'text-white shadow-lg'
                  : 'text-white/40 hover:text-white/70'
              }`}
              style={activeModule === mod ? { backgroundColor: config.color } : {}}
            >
              {config.label}
            </button>
          );
        })}
      </div>

      <div className="min-h-[400px]">
        {currentLesson ? (
          <motion.div
            key={`${unitId}-${activeModule}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {activeModule === 'vocabulary' && (
              <VocabularyCard
                content={currentLesson.content as VocabularyContent}
                onComplete={handleComplete}
              />
            )}
            {activeModule === 'grammar' && (
              <GrammarQuiz
                content={currentLesson.content as GrammarContent}
                onComplete={handleComplete}
              />
            )}
            {activeModule === 'speaking' && (
              <SpeakingPractice
                content={currentLesson.content as SpeakingContent}
                onComplete={handleComplete}
              />
            )}
            {activeModule === 'listening' && (
              <ListeningExercise
                content={currentLesson.content as ListeningContent}
                onComplete={handleComplete}
              />
            )}
          </motion.div>
        ) : (
          <div className="text-center py-20 text-white/30">
            该单元暂无此模块内容
          </div>
        )}
      </div>
    </motion.div>
  );
}